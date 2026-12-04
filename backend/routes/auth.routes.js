const express = require("express");
const authController = require("../controllers/auth.controller");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/api/auth/signup", authController.signup);
router.post("/api/auth/login", authController.login);
router.get("/api/auth/login-rate-limit", authController.loginRateLimitStatus);
router.get("/api/auth/session", auth, authController.currentSession);
router.post("/api/auth/logout", auth, authController.logout);

module.exports = router;
