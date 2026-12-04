const loginForm = document.getElementById("loginForm");
const loginIdentifier = document.getElementById("login");
const loginPassword = document.getElementById("password");
const loginSubmitButton = document.getElementById("loginSubmitButton");
const loginRestrictionStatus = document.getElementById("loginRestrictionStatus");
const signupLink = document.getElementById("signupLink");

let loginRequestToast = null;
let loginRequestInFlight = false;
let loginRestrictionUntil = 0;
let loginRestrictionNeedsRecheck = false;
let loginRestrictionTimer = null;
let loginRestrictionRetryTimer = null;
let loginRestrictionCheckPromise = null;

function setLoginToast(message, type = "info") {
    if (
        loginRequestToast?.element.isConnected &&
        !loginRequestToast.element.classList.contains("is-leaving")
    ) {
        loginRequestToast.update(message, { type });
    } else {
        loginRequestToast = window.showToast(message, { type });
    }
}

if (signupLink) {
    signupLink.addEventListener("click", (event) => {
        if (!window.authMechanics.isUnmodifiedPrimaryClick(event)) return;

        event.preventDefault();
        window.location.replace(signupLink.href);
    });
}

function updateLoginRestrictionUI() {
    if (!loginRestrictionStatus || !loginSubmitButton) return;

    const remainingSeconds = Math.max(
        0,
        Math.ceil((loginRestrictionUntil - Date.now()) / 1000)
    );
    const isRestricted = remainingSeconds > 0 || loginRestrictionNeedsRecheck;

    loginRestrictionStatus.hidden = !isRestricted;
    if (isRestricted) {
        const minutes = Math.floor(remainingSeconds / 60);
        const seconds = remainingSeconds % 60;
        loginRestrictionStatus.textContent =
            `Too many unsuccessful attempts, try after ${String(minutes).padStart(2, "0")}:` +
            String(seconds).padStart(2, "0");
    }

    loginSubmitButton.disabled = loginRequestInFlight || isRestricted;
}

function clearLoginRestriction() {
    loginRestrictionUntil = 0;
    loginRestrictionNeedsRecheck = false;
    if (loginRestrictionTimer) {
        clearInterval(loginRestrictionTimer);
        loginRestrictionTimer = null;
    }
    if (loginRestrictionRetryTimer) {
        clearTimeout(loginRestrictionRetryTimer);
        loginRestrictionRetryTimer = null;
    }
    updateLoginRestrictionUI();
}

function applyLoginRestriction(retryAfterMs) {
    loginRestrictionUntil = Date.now() + Math.max(0, retryAfterMs);
    loginRestrictionNeedsRecheck = false;

    if (loginRestrictionTimer) {
        clearInterval(loginRestrictionTimer);
    }

    loginRestrictionTimer = setInterval(() => {
        if (Date.now() >= loginRestrictionUntil) {
            loginRestrictionNeedsRecheck = true;
            updateLoginRestrictionUI();
            void refreshLoginRestriction();
            return;
        }

        updateLoginRestrictionUI();
    }, 1000);

    updateLoginRestrictionUI();
}

function refreshLoginRestriction() {
    if (loginRestrictionCheckPromise) return loginRestrictionCheckPromise;

    loginRestrictionCheckPromise = (async () => {
        try {
            const response = await fetch(
                `${window.backend_url}/api/auth/login-rate-limit`,
                { credentials: "include" }
            );
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.message || "Could not check login availability.");
            }

            if (data.restricted && Number.isFinite(data.retryAfterMs)) {
                applyLoginRestriction(data.retryAfterMs);
            } else {
                clearLoginRestriction();
            }
        } catch (error) {
            console.warn("Could not refresh password login restriction.", error);
            if (loginRestrictionNeedsRecheck && !loginRestrictionRetryTimer) {
                loginRestrictionRetryTimer = setTimeout(() => {
                    loginRestrictionRetryTimer = null;
                    void refreshLoginRestriction();
                }, 3000);
            }
        } finally {
            loginRestrictionCheckPromise = null;
            updateLoginRestrictionUI();
        }
    })();

    return loginRestrictionCheckPromise;
}

function handleLoginRestriction(error) {
    const retryAfterMs = error?.data?.retryAfterMs;
    if (error?.data?.restricted && Number.isFinite(retryAfterMs)) {
        applyLoginRestriction(retryAfterMs);
        loginRequestToast?.dismiss();
        return true;
    }

    return false;
}

if (loginForm) {
    void refreshLoginRestriction();

    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (loginRequestInFlight) return;
        loginRequestInFlight = true;

        const login = loginIdentifier.value.trim();
        const password = loginPassword.value;
        setLoginToast("Logging in...", "loading");
        loginSubmitButton.disabled = true;

        try {
            const data = await window.authMechanics.postAuth(
                "/api/auth/login",
                { login, password },
                "Could not login."
            );
            loginRequestToast?.dismiss();
            window.saveAuthenticatedSession(data.user);
            window.queueToast("Logged in successfully.", "success");
            window.redirectAfterAuthentication(data.user);
        } catch (error) {
            console.error(error);
            if (handleLoginRestriction(error)) {
                return;
            }
            const errorMessage = error instanceof TypeError
                ? "Cannot reach the backend. Please try again shortly."
                : error.message || "Could not login.";

            setLoginToast(errorMessage, "error");
        } finally {
            loginRequestInFlight = false;
            updateLoginRestrictionUI();
        }
    });
}

window.addEventListener("pageshow", () => {
    void refreshLoginRestriction();
});

window.addEventListener("focus", () => {
    void refreshLoginRestriction();
});

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        void refreshLoginRestriction();
    }
});
