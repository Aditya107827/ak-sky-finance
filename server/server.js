
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const enquiryRoutes = require("./routes/enquiryRoutes");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(helmet());


app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
    })
);


app.use(express.json({ limit: "10kb" }));

app.use(cookieParser());
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many login attempts. Please try again later.",
    },
});

app.use("/api/auth/login", loginLimiter);
app.use("/api/auth", authRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AK Sky Finance API is running",
    });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {

        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing in .env");
        }

        if (!process.env.CSRF_SECRET || process.env.CSRF_SECRET.length < 32) {
            throw new Error("A strong CSRF_SECRET is required.");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
