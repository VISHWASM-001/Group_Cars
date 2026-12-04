const { isPlainObject, isValidEmail } = require("../utils/validation");

function parseSignupCredentials(body) {
    const value = isPlainObject(body) ? body : {};
    const username = typeof value.username === "string"
        ? value.username.trim().toLowerCase()
        : "";
    const email = typeof value.email === "string"
        ? value.email.trim().toLowerCase()
        : "";
    const password = typeof value.password === "string" ? value.password : "";

    if (!/^[a-z0-9_]{3,30}$/.test(username)) {
        return {
            valid: false,
            status: 400,
            message: "Username must be 3 to 30 characters and use only letters, numbers or underscores."
        };
    }

    if (!isValidEmail(email)) {
        return {
            valid: false,
            status: 400,
            message: "Enter a valid email address."
        };
    }

    if (password.length < 6 || Buffer.byteLength(password, "utf8") > 72) {
        return {
            valid: false,
            status: 400,
            message: "Password must be at least 6 characters and no more than 72 bytes."
        };
    }

    return { valid: true, username, email, password };
}

function parsePasswordLogin(body) {
    const value = isPlainObject(body) ? body : {};
    const { login, password } = value;
    if (
        !login ||
        !password ||
        typeof login !== "string" ||
        typeof password !== "string"
    ) {
        return {
            valid: false,
            status: 400,
            message: "Username/email and password are required."
        };
    }

    return { valid: true, login, password };
}

module.exports = {
    parsePasswordLogin,
    parseSignupCredentials
};
