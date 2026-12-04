const loginLink = document.getElementById("loginLink");
const signupForm = document.getElementById("signupForm");
let signupToast = null;
let signupRequestInFlight = false;

if (loginLink) {
    loginLink.addEventListener("click", (event) => {
        if (!window.authMechanics.isUnmodifiedPrimaryClick(event)) return;

        event.preventDefault();
        window.location.replace(loginLink.href);
    });
}

function setSignupMessage(message, type = "info") {
    if (!message) {
        signupToast?.dismiss();
        signupToast = null;
        return;
    }

    if (
        signupToast?.element.isConnected &&
        !signupToast.element.classList.contains("is-leaving")
    ) {
        signupToast.update(message, { type });
    } else {
        signupToast = window.showToast(message, { type });
    }
}

if (signupForm) {
    signupForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (signupRequestInFlight) return;

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const submitButton = signupForm.querySelector('button[type="submit"]');

        signupRequestInFlight = true;
        setSignupMessage("Creating account...", "loading");
        submitButton.disabled = true;

        try {
            const data = await window.authMechanics.postAuth(
                "/api/auth/signup",
                { username, email, password },
                "Could not complete signup."
            );

            signupToast?.dismiss();
            window.saveAuthenticatedSession(data.user);
            window.queueToast("Account created successfully.", "success");
            window.redirectAfterAuthentication(data.user);
        } catch (error) {
            console.error(error);
            const message = error instanceof TypeError
                ? "Cannot reach the backend. Please try again shortly."
                : error.message || "Could not complete signup.";
            setSignupMessage(message, "error");
        } finally {
            signupRequestInFlight = false;
            submitButton.disabled = false;
        }
    });
}
