const { Router } = require("express");
const bcrypt = require("bcrypt");
const { UserModel } = require("../model/UserModel");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const LoginRouter = Router();

LoginRouter.post("/", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate inputs
        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required"
            });
        }

        // Find user
        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        // Generate token
        const token = jwt.sign(
            { user_id: user._id },
            process.env.JWT_SECRET || process.env.PRIVATE_KEY,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({
            error: "Internal server error"
        });
    }
});

module.exports = { LoginRouter };
