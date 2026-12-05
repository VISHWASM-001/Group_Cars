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
        if (path === "/" || path === "/pages/slideshow" || path.endsWith("/pages/slideshow") || path === "/slideshow") return "/cars";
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
                <a class="logo" href="${resolveNavHref("/cars")}" aria-label="Group Cars home">
                    <span class="logo-track" aria-hidden="true">
                        <span class="logo-speedline"></span>
                        <span class="logo-car logo-car-1">
                            <svg viewBox="0 0 36 16" width="32" height="14" fill="none">
                                <path class="car-trail" d="M0 11H6" stroke="#2563eb" stroke-width="1.6" stroke-linecap="round"/>
                                <path class="car-trail" d="M2 8.5H6.5" stroke="#60a5fa" stroke-width="1.2" stroke-linecap="round"/>
                                <path d="M7 11.5H29.5C31 11.5 32 10.6 32 9.4C32 8.1 30.8 7.3 29 7.1L25.5 6.8L22.2 3.3C21.5 2.5 20.5 2.1 19.3 2.1H13.5C12.1 2.1 10.9 2.8 10.1 4L8.2 6.8L6.8 7.3C5.8 7.7 5.3 8.5 5.3 9.5C5.3 10.7 6 11.5 7 11.5Z" fill="url(#gcCarBlue)"/>
                                <path d="M13.5 3.4H19.1C19.9 3.4 20.6 3.7 21.1 4.3L23.4 6.8H10.5L12.1 4.3C12.5 3.7 13 3.4 13.5 3.4Z" fill="#dbeafe"/>
                                <circle class="car-headlight" cx="31.2" cy="8.8" r="1.1" fill="#fde047"/>
                                <g class="car-wheel">
                                    <circle cx="11.5" cy="11.8" r="2.7" fill="#0f172a"/>
                                    <circle cx="11.5" cy="11.8" r="1.2" fill="#e2e8f0"/>
                                    <line x1="11.5" y1="9.6" x2="11.5" y2="14" stroke="#64748b" stroke-width="0.7"/>
                                </g>
                                <g class="car-wheel">
                                    <circle cx="25.5" cy="11.8" r="2.7" fill="#0f172a"/>
                                    <circle cx="25.5" cy="11.8" r="1.2" fill="#e2e8f0"/>
                                    <line x1="25.5" y1="9.6" x2="25.5" y2="14" stroke="#64748b" stroke-width="0.7"/>
                                </g>
                                <defs>
                                    <linearGradient id="gcCarBlue" x1="5" y1="2" x2="32" y2="12" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#2563eb"/>
                                        <stop offset="1" stop-color="#4f46e5"/>
                                    </linearGradient>
                                </defs>
                            </svg>
                        </span>
                        <span class="logo-car logo-car-2">
                            <svg viewBox="0 0 36 16" width="32" height="14" fill="none">
                                <path class="car-trail" d="M0 11H5.5" stroke="#f97316" stroke-width="1.6" stroke-linecap="round"/>
                                <path class="car-trail" d="M1.5 8.2H5.5" stroke="#fdba74" stroke-width="1.2" stroke-linecap="round"/>
                                <path d="M6.8 11.5H29.6C31 11.5 32 10.6 32 9.2V7.8C32 6.8 31.2 6.2 30.1 6L26.8 5.6L24.5 2.4C24 1.8 23.2 1.5 22.3 1.5H10.5C9.3 1.5 8.3 2.3 7.9 3.4L6.3 7.2C5.7 7.6 5.4 8.3 5.4 9.2C5.4 10.6 6 11.5 6.8 11.5Z" fill="url(#gcCarOrange)"/>
                                <path d="M11 2.9H22.1C22.7 2.9 23.2 3.2 23.6 3.7L25.1 5.7H9.2L10.1 3.6C10.3 3.2 10.6 2.9 11 2.9Z" fill="#ffedd5"/>
                                <circle class="car-headlight" cx="31.2" cy="8.4" r="1.1" fill="#fef08a"/>
                                <g class="car-wheel">
                                    <circle cx="11.2" cy="11.8" r="2.7" fill="#0f172a"/>
                                    <circle cx="11.2" cy="11.8" r="1.2" fill="#e2e8f0"/>
                                    <line x1="11.2" y1="9.6" x2="11.2" y2="14" stroke="#64748b" stroke-width="0.7"/>
                                </g>
                                <g class="car-wheel">
                                    <circle cx="25.6" cy="11.8" r="2.7" fill="#0f172a"/>
                                    <circle cx="25.6" cy="11.8" r="1.2" fill="#e2e8f0"/>
                                    <line x1="25.6" y1="9.6" x2="25.6" y2="14" stroke="#64748b" stroke-width="0.7"/>
                                </g>
                                <defs>
                                    <linearGradient id="gcCarOrange" x1="5" y1="1.5" x2="32" y2="12" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#f97316"/>
                                        <stop offset="1" stop-color="#ea580c"/>
                                    </linearGradient>
                                </defs>
                            </svg>
                        </span>
                        <span class="logo-car logo-car-3">
                            <svg viewBox="0 0 36 16" width="32" height="14" fill="none">
                                <path class="car-trail" d="M0 11H5.5" stroke="#0d9488" stroke-width="1.6" stroke-linecap="round"/>
                                <path d="M7.2 11.5H29.4C30.9 11.5 32 10.7 32 9.4C32 8.2 31 7.4 29.4 7.1L25.4 6.5L21.5 3.1C20.8 2.5 19.8 2.2 18.8 2.2H12.2C10.9 2.2 9.8 2.9 9.1 4L7.2 7.1C6 7.5 5.4 8.4 5.4 9.5C5.4 10.7 6.1 11.5 7.2 11.5Z" fill="url(#gcCarTeal)"/>
                                <path d="M12.5 3.4H18.5C19.2 3.4 19.9 3.7 20.5 4.2L22.9 6.4H9.9L11.4 4.1C11.7 3.6 12.1 3.4 12.5 3.4Z" fill="#ccfbf1"/>
                                <circle class="car-headlight" cx="31.2" cy="8.8" r="1.1" fill="#fde047"/>
                                <g class="car-wheel">
                                    <circle cx="11.4" cy="11.8" r="2.7" fill="#0f172a"/>
                                    <circle cx="11.4" cy="11.8" r="1.2" fill="#e2e8f0"/>
                                    <line x1="11.4" y1="9.6" x2="11.4" y2="14" stroke="#64748b" stroke-width="0.7"/>
                                </g>
                                <g class="car-wheel">
                                    <circle cx="25.5" cy="11.8" r="2.7" fill="#0f172a"/>
                                    <circle cx="25.5" cy="11.8" r="1.2" fill="#e2e8f0"/>
                                    <line x1="25.5" y1="9.6" x2="25.5" y2="14" stroke="#64748b" stroke-width="0.7"/>
                                </g>
                                <defs>
                                    <linearGradient id="gcCarTeal" x1="5" y1="2" x2="32" y2="12" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#0d9488"/>
                                        <stop offset="1" stop-color="#2563eb"/>
                                    </linearGradient>
                                </defs>
                            </svg>
                        </span>
                    </span>
                    <span class="logo-wordmark">
                        <span class="logo-word-group">GROUP</span>
                        <span class="logo-word-cars">CARS</span>
                    </span>
                </a>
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
                    window.location.replace(resolveNavHref("/cars"));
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
