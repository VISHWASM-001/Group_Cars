function redirectToAuthenticatedDestination() {
    const target = typeof window.resolveAppHref === "function"
        ? window.resolveAppHref("/cars")
        : "/cars";
    window.location.replace(target);
}

window.redirectAfterAuthentication = redirectToAuthenticatedDestination;
