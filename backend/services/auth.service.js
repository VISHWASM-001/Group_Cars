const jwt = require("jsonwebtoken");

function serializeSessionUser(user) {
    return {
        id: user._id,
        username: user.username,
        email: user.email
    };
}

function createAuthSession(user) {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing.");
    }

    const sessionVersion = Number.isSafeInteger(user.sessionVersion) && user.sessionVersion >= 0
        ? user.sessionVersion
        : 0;
    const token = jwt.sign(
        { userId: user._id.toString(), sessionVersion },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return {
        token,
        user: serializeSessionUser(user)
    };
}

module.exports = {
    serializeSessionUser,
    createAuthSession
};
