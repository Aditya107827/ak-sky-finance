const { doubleCsrf } = require("csrf-csrf");

const {
    generateCsrfToken,
    doubleCsrfProtection,
} = doubleCsrf({
    getSecret: () => process.env.CSRF_SECRET,

    getSessionIdentifier: (req) => req.ip,

    cookieName: "csrf-token",

    cookieOptions: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
    },

    getTokenFromRequest: (req) => req.headers["x-csrf-token"],

    ignoredMethods: ["GET", "HEAD", "OPTIONS"],
});

module.exports = {
    generateToken: generateCsrfToken,
    doubleCsrfProtection,
};