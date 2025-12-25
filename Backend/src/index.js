const express = require("express");
const { connection } = require("./config/db");
const { CalculateBMIRouter } = require("./Routes/CalculateBmi.rout");
const { GetHistoryRouter } = require("./Routes/GetHistory.rout");
const { LoginRouter } = require("./Routes/Login.rout");
const { ProfileRouter } = require("./Routes/Profile.rout");
const { SignupRouter } = require("./Routes/Signup.rout");
const cors = require('cors');
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 8500;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Routes
app.use("/api/login", LoginRouter);
app.use("/api/signup", SignupRouter);
app.use("/api/profile", ProfileRouter);
app.use("/api/bmicalculator", CalculateBMIRouter);
app.use("/api/bmihistory", GetHistoryRouter);

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error handler:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, async () => {
    try {
        await connection;
        console.log("✅ Database Connected");
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    } catch (error) {
        console.error("❌ Database connection failed:", error);
        process.exit(1);
    }
});
