const bcrypt = require("bcryptjs");
const User = require("../models/User");
const connectDB = require("../config/database");
const {
    createAuthSession,
    serializeSessionUser
} = require("../services/auth.service");
const loginRateLimitService = require("../services/login-rate-limit.service");
const {
    parsePasswordLogin,
    parseSignupCredentials
} = require("../schemas/auth.schemas");
const { setSessionCookie, clearSessionCookie } = require("../utils/auth-cookie");
const { logFailure } = require("../utils/safe-log");

function sendAuthenticatedSession(res, session, status = 200) {
    res.set("Cache-Control", "no-store");
    setSessionCookie(res, session.token);
    return res.status(status).json({
        success: true,
        user: session.user
    });
}

function sendLoginRestriction(res, retryAfterMs) {
    return res.status(429).json({
        restricted: true,
        retryAfterMs,
        message: "Login temporarily restricted."
    });
}

async function respondToFailedLogin(
    res,
    keys,
    message = "Invalid username/email or password."
) {
    await loginRateLimitService.recordIpFailure(keys.ip);
    const restriction = await loginRateLimitService.getRestriction(keys);

    if (restriction.restricted) {
        return sendLoginRestriction(res, restriction.retryAfterMs);
    }

    return res.status(401).json({ message });
}

async function getRateLimitKeys(req, res) {
    await connectDB();
    return loginRateLimitService.getRateLimitKeys(req, res);
}

const signup = async (req, res) => {
    try {
        const credentials = parseSignupCredentials(req.body);
        if (!credentials.valid) {
            return res.status(credentials.status).json({
                message: credentials.message
            });
        }

        const { username, email, password } = credentials;
        await connectDB();

        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return res.status(409).json({
                message: "User already exists. Please log in."
            });
        }

        const existingUsername = await User.findOne({ username });
        if (existingUsername) {
            return res.status(409).json({
                message: "That username is already taken. Please choose another one."
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const user = await User.create({
            username,
            email,
            passwordHash
        });

        return sendAuthenticatedSession(res, createAuthSession(user), 201);
    } catch (error) {
        if (error.code === 11000) {
            const duplicateFields = Object.keys(error.keyPattern || error.keyValue || {});
            if (duplicateFields.includes("username")) {
                return res.status(409).json({
                    message: "That username is already taken. Please choose another one."
                });
            }
            return res.status(409).json({
                message: "User already exists. Please log in."
            });
        }

        logFailure("Signup failed.", error);
        return res.status(500).json({ message: "Could not create account." });
    }
};

const loginRateLimitStatus = async (req, res) => {
    res.set("Cache-Control", "no-store");

    try {
        const keys = await getRateLimitKeys(req, res);
        const restriction = await loginRateLimitService.getRestriction(keys);

        return res.json(restriction);
    } catch (error) {
        logFailure("Login rate-limit status failed.", error);
        return res.status(500).json({
            message: "Could not check login availability."
        });
    }
};

const login = async (req, res) => {
    try {
        const keys = await getRateLimitKeys(req, res);
        const currentRestriction = await loginRateLimitService.getRestriction(keys);
        if (currentRestriction.restricted) {
            return sendLoginRestriction(res, currentRestriction.retryAfterMs);
        }

        const credentials = parsePasswordLogin(req.body);
        if (!credentials.valid) {
            return res.status(credentials.status).json({
                message: credentials.message
            });
        }
        const { login: loginInput, password } = credentials;

        const deviceAttempt = await loginRateLimitService.reserveDeviceAttempt(keys.device);
        if (!deviceAttempt) {
            const restriction = await loginRateLimitService.getRestriction(keys);
            return sendLoginRestriction(res, restriction.retryAfterMs);
        }

        if (
            deviceAttempt.restrictedUntil &&
            deviceAttempt.restrictedUntil.getTime() > Date.now()
        ) {
            return sendLoginRestriction(
                res,
                deviceAttempt.restrictedUntil.getTime() - Date.now()
            );
        }

        if (loginInput.trim().length > 254 || Buffer.byteLength(password, "utf8") > 72) {
            return respondToFailedLogin(res, keys);
        }

        const loginValue = loginInput.toLowerCase().trim();
        const user = await User.findOne({
            $or: [
                { username: loginValue },
                { email: loginValue }
            ]
        }).select("+sessionVersion");

        if (!user || !user.passwordHash) {
            return respondToFailedLogin(
                res,
                keys,
                !user ? "User does not exist. Please sign up." : undefined
            );
        }

        const passwordMatch = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatch) {
            return respondToFailedLogin(res, keys);
        }

        await loginRateLimitService.resetDeviceFailures(keys.device);
        return sendAuthenticatedSession(res, createAuthSession(user));
    } catch (error) {
        logFailure("Login failed.", error);
        return res.status(500).json({ message: "Could not login." });
    }
};

const currentSession = async (req, res) => {
    res.set("Cache-Control", "no-store");
    try {
        await connectDB();
        const user = await User.findById(req.userId);
        if (!user) {
            clearSessionCookie(res);
            return res.status(401).json({ message: "Session is no longer valid." });
        }

        return res.json({ user: serializeSessionUser(user) });
    } catch (error) {
        logFailure("Current session check failed.", error);
        return res.status(500).json({ message: "Could not verify session." });
    }
};

const logout = async (req, res) => {
    res.set("Cache-Control", "no-store");
    try {
        await connectDB();
        await User.updateOne(
            { _id: req.userId },
            { $inc: { sessionVersion: 1 } },
            { timestamps: false }
        );
        clearSessionCookie(res);
        return res.json({ success: true });
    } catch (error) {
        clearSessionCookie(res);
        logFailure("Logout failed.", error);
        return res.status(500).json({ message: "Could not end the server session." });
    }
};

module.exports = {
    signup,
    login,
    loginRateLimitStatus,
    currentSession,
    logout
};
