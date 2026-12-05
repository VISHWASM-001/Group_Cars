import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import test from "node:test";

const authMechanicsSource = await readFile(
    new URL("../js/shared/auth-mechanics.js", import.meta.url),
    "utf8"
);
const authRedirectSource = await readFile(
    new URL("../js/shared/auth-redirect.js", import.meta.url),
    "utf8"
);
const navbarSource = await readFile(
    new URL("../js/shared/navbar.js", import.meta.url),
    "utf8"
);

test("auth links intercept only unmodified primary clicks", () => {
    const window = {};
    runInNewContext(authMechanicsSource, { window });

    const isUnmodifiedPrimaryClick = window.authMechanics.isUnmodifiedPrimaryClick;
    assert.equal(isUnmodifiedPrimaryClick({ button: 0 }), true);
    for (const event of [
        { button: 1 },
        { button: 0, ctrlKey: true },
        { button: 0, metaKey: true },
        { button: 0, shiftKey: true },
        { button: 0, altKey: true }
    ]) {
        assert.equal(isUnmodifiedPrimaryClick(event), false);
    }
});

test("post-authentication redirect navigates to /cars instead of looping on /", () => {
    const redirects = [];
    const window = {
        location: {
            replace: (target) => redirects.push(target)
        }
    };
    runInNewContext(authRedirectSource, { window });
    window.redirectAfterAuthentication();

    assert.deepEqual(redirects, ["/cars"]);
});

test("navbar renders Hello greeting only for authenticated users", () => {
    function runNavbar(storedUser, pathname = "/cars") {
        const greetingEl = { textContent: "" };
        const navbarEl = {
            innerHTML: "",
            querySelector: (sel) => (sel === "#navUserGreeting" ? greetingEl : null),
            querySelectorAll: () => []
        };
        const storage = new Map(
            storedUser === null ? [] : [["user", JSON.stringify(storedUser)]]
        );
        const window = {
            location: { protocol: "https:", pathname }
        };
        const document = {
            readyState: "complete",
            getElementById: (id) => {
                if (id === "navbar") return navbarEl;
                if (id === "navUserGreeting" && navbarEl.innerHTML.includes("navUserGreeting")) {
                    return greetingEl;
                }
                return null;
            }
        };
        const localStorage = {
            getItem: (key) => storage.get(key) ?? null,
            setItem: (key, val) => storage.set(key, val),
            removeItem: (key) => storage.delete(key)
        };

        runInNewContext(navbarSource, { window, document, localStorage });
        return { navbarHtml: navbarEl.innerHTML, greetingText: greetingEl.textContent };
    }

    const guest = runNavbar(null);
    assert.equal(guest.greetingText, "");
    assert.ok(!guest.navbarHtml.includes("navUserGreeting"));

    const namedUser = runNavbar({ id: "u1", username: "tejas" });
    assert.equal(namedUser.greetingText, "Hello, tejas");

    const fallbackUser = runNavbar({ id: "u2" });
    assert.equal(fallbackUser.greetingText, "Hello, User");

    const carDetailPage = runNavbar({ id: "u1", username: "hb24_2" }, "/car");
    assert.equal(carDetailPage.greetingText, "");
    assert.ok(!carDetailPage.navbarHtml.includes("navUserGreeting"));
    assert.ok(!carDetailPage.navbarHtml.includes("Logout"));
    assert.ok(!carDetailPage.navbarHtml.includes('href="/cars">Cars</a>'));

    const guestRoot = runNavbar(null, "/");
    assert.ok(guestRoot.navbarHtml.includes('href="/cars" class="active" aria-current="page">Cars</a>'));
    assert.ok(guestRoot.navbarHtml.includes('class="logo-track"'));
    assert.ok(guestRoot.navbarHtml.includes('logo-car-1') && guestRoot.navbarHtml.includes('logo-car-3'));
    assert.ok(guestRoot.navbarHtml.includes('logo-wordmark'));
});

test("logout redirects to /cars instead of /login", async () => {
    const logoutClickHandlers = [];
    const redirects = [];
    const navbarEl = {
        innerHTML: "",
        querySelector: () => null,
        querySelectorAll: (sel) => {
            if (sel === "[data-auth-logout]") {
                return [{
                    addEventListener: (type, fn) => {
                        if (type === "click") logoutClickHandlers.push(fn);
                    }
                }];
            }
            return [];
        }
    };
    const storage = new Map([["user", JSON.stringify({ id: "u1", username: "tejas" })]]);
    const window = {
        backend_url: "http://localhost:4000",
        location: {
            protocol: "https:",
            pathname: "/cars",
            replace: (target) => redirects.push(target)
        },
        fetch: async () => ({ ok: true })
    };
    const document = {
        readyState: "complete",
        getElementById: (id) => (id === "navbar" ? navbarEl : null)
    };
    const localStorage = {
        getItem: (key) => storage.get(key) ?? null,
        setItem: (key, val) => storage.set(key, val),
        removeItem: (key) => storage.delete(key)
    };

    const sessionStorage = {
        clear: () => {}
    };

    runInNewContext(navbarSource, { window, document, localStorage, sessionStorage, console });
    assert.equal(logoutClickHandlers.length, 1);
    logoutClickHandlers[0]();

    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.deepEqual(redirects, ["/cars"]);
});
