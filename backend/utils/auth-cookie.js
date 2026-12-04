const SESSION_COOKIE_NAME = "mustmake_session";
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const LOCAL_LOOPBACK_ORIGIN_RE = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/i;
const { frontend_origins } = require("../config/urls");

function getCookieOptions(maxAge) {
    return {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        path: "/",
        maxAge
    };
}

function setSessionCookie(res, token) {
    res.cookie(SESSION_COOKIE_NAME, token, getCookieOptions(SESSION_MAX_AGE_MS));
}

function clearSessionCookie(res) {
    const { maxAge, ...options } = getCookieOptions(SESSION_MAX_AGE_MS);
    res.clearCookie(SESSION_COOKIE_NAME, options);
}

function getFrontendOrigins() {
    const configuredOrigins = (process.env.FRONTEND_ORIGINS || "")
        .split(",")
        .map(origin => origin.trim())
        .filter(Boolean);

    return new Set([
        ...frontend_origins,
        ...configuredOrigins
    ]);
}

function isOriginAllowed(origin, req, allowedOrigins = getFrontendOrigins()) {
    if (!origin || typeof origin !== "string") {
        return false;
    }

    if (allowedOrigins.has(origin) || LOCAL_LOOPBACK_ORIGIN_RE.test(origin)) {
        return true;
    }

    const requestHost = req?.get?.("host");
    if (requestHost) {
        try {
            const parsedOrigin = new URL(origin);
            const expectedProtocol = `${req.protocol || "http"}:`;
            if (parsedOrigin.protocol === expectedProtocol && parsedOrigin.host === requestHost) {
                return true;
            }
        } catch {
            return false;
        }
    }

    return false;
}

module.exports = {
    SESSION_COOKIE_NAME,
    getSessionCookieOptions: () => getCookieOptions(SESSION_MAX_AGE_MS),
    setSessionCookie,
    clearSessionCookie,
    getFrontendOrigins,
    isOriginAllowed
};
