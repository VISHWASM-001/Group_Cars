(function () {
    "use strict";

    function parseStoredUser(value) {
        try {
            return JSON.parse(value || "null");
        } catch {
            return null;
        }
    }

    window.clearPrivateCaches = function () {
        try {
            sessionStorage.clear();
        } catch (error) {
            console.warn("Could not clear private session caches.", error);
        }
    };

    window.saveAuthenticatedSession = function (user) {
        localStorage.removeItem("token");
        localStorage.setItem("user", JSON.stringify(user));
    };

    function getCurrentPage() {
        const path = window.location.pathname
            .replace(/\.html$/, "")
            .replace(/\/+$/, "") || "/";

        if (path === "/pages/login" || path.endsWith("/pages/login")) return "/login";
        if (path === "/pages/signup" || path.endsWith("/pages/signup")) return "/signup";
        if (path === "/pages/slideshow" || path.endsWith("/pages/slideshow") || path === "/slideshow") return "/cars";
        if (path === "/pages/car" || path.endsWith("/pages/car")) return "/car";
        return path;
    }

    function isPagesFileContext() {
        return window.location?.protocol === "file:" ||
            Boolean(window.location?.pathname?.includes("/pages/"));
    }

    function resolveNavHref(route, query) {
        const suffix = query ? `?${query}` : "";
        if (isPagesFileContext()) {
            const fileName = route === "/slideshow" || route === "/cars"
                ? "slideshow.html"
                : route === "/signup"
                    ? "signup.html"
                    : route === "/car"
                        ? "car.html"
                        : "login.html";
            return `./${fileName}${suffix}`;
        }
        return `${route}${suffix}`;
    }

    window.resolveAppHref = resolveNavHref;

    function navLink(route, label, currentPage) {
        const active = currentPage === route;
        const href = resolveNavHref(route);
        return `<a href="${href}"${active ? ' class="active" aria-current="page"' : ""}>${label}</a>`;
    }

    function initNavbar() {
        const container = document.getElementById("navbar");
        if (!container) return;

        const currentPage = getCurrentPage();
        const storedUser = parseStoredUser(localStorage.getItem("user"));
        const isAuthenticated = Boolean(
            storedUser && typeof storedUser === "object" && !Array.isArray(storedUser)
        );
        const rawDisplayName = isAuthenticated && typeof storedUser.username === "string"
            ? storedUser.username.trim()
            : "";
        const displayName = rawDisplayName || "User";

        const isCarDetailPage = currentPage === "/car";

        const actionsHTML = isCarDetailPage
            ? ""
            : isAuthenticated
                ? `
                <nav class="guest-actions" aria-label="Account">
                    <span class="nav-user-greeting" id="navUserGreeting"></span>
                    ${navLink("/cars", "Cars", currentPage)}
                    <button class="nav-logout-button" type="button" data-auth-logout>Logout</button>
                </nav>
            `
                : `
                <nav class="guest-actions" aria-label="Account">
                    ${navLink("/cars", "Cars", currentPage)}
                    ${navLink("/login", "Login", currentPage)}
                    ${navLink("/signup", "Sign up", currentPage)}
                </nav>
            `;

        container.innerHTML = `
            <header class="topbar">
                <a class="logo" href="${resolveNavHref("/cars")}" aria-label="Group Cars home">GROUP CARS</a>
                ${actionsHTML}
            </header>
        `;

        if (isAuthenticated && !isCarDetailPage) {
            const greetingEl = typeof document.getElementById === "function"
                ? document.getElementById("navUserGreeting")
                : container.querySelector?.("#navUserGreeting");
            if (greetingEl) {
                greetingEl.textContent = `Hello, ${displayName}`;
            }
        }

        const signupLink = document.getElementById("signupLink");
        if (signupLink) signupLink.href = resolveNavHref("/signup");
        const loginLink = document.getElementById("loginLink");
        if (loginLink) loginLink.href = resolveNavHref("/login");

        container.querySelectorAll("[data-auth-logout]").forEach((button) => {
            button.addEventListener("click", () => {
                window.clearPrivateCaches();
                localStorage.removeItem("user");
                window.fetch(`${window.backend_url}/api/auth/logout`, {
                    method: "POST"
                }).catch((error) => {
                    console.warn("Could not end the server session.", error);
                }).finally(() => {
                    window.location.replace(resolveNavHref("/login"));
                });
            });
        });
    }

    window.renderNavbar = initNavbar;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initNavbar, { once: true });
    } else {
        initNavbar();
    }
})();
