require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const csrfOrigin = require("./middleware/csrf-origin");
const authRoutes = require("./routes/auth.routes");
const { getFrontendOrigins, isOriginAllowed } = require("./utils/auth-cookie");

const app = express();
const allowedOrigins = getFrontendOrigins();
const frontendDir = path.join(__dirname, "..", "frontend");
const pageRoutes = {
    "/": "slideshow.html",
    "/login": "login.html",
    "/signup": "signup.html",
    "/cars": "slideshow.html",
    "/slideshow": "slideshow.html",
    "/car": "car.html"
};

app.set("trust proxy", 1);
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: false
}));
app.use(cors((req, callback) => {
    callback(null, {
        origin(origin, originCallback) {
            if (!origin || isOriginAllowed(origin, req, allowedOrigins)) {
                return originCallback(null, true);
            }
            const error = new Error("Origin not allowed by CORS.");
            error.status = 403;
            return originCallback(error);
        },
        credentials: true
    });
}));
app.use(express.json({ limit: "16kb" }));
app.use(csrfOrigin);

app.get("/api/health", (req, res) => {
    res.json({ ok: true });
});

app.use(authRoutes);

Object.entries(pageRoutes).forEach(([route, fileName]) => {
    app.get(route, (req, res) => {
        res.sendFile(path.join(frontendDir, "pages", fileName));
    });
});

app.use(express.static(frontendDir));

app.use((err, req, res, next) => {
    res.status(err.status || 500).json({
        message: err.message || "Internal server error."
    });
});

if (require.main === module) {
    const port = Number(process.env.PORT) || 4000;
    app.listen(port, () => {
        console.log(`Auth server listening on port ${port}`);
    });
}

module.exports = app;
