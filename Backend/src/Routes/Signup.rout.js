const { Router } = require("express");
const bcrypt = require("bcrypt");
const { UserModel } = require("../model/UserModel");

const SignupRouter = Router();

SignupRouter.post("/", async (req, res) => {
    try {
        const { email, password, name } = req.body;

        // Validate inputs
        if (!email || !password || !name) {
            return res.status(400).json({
                error: "Name, email, and password are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                error: "Password must be at least 6 characters long"
            });
        }

        // Check if user already exists
        const userExist = await UserModel.findOne({ email });

        if (userExist) {
            return res.status(409).json({
                error: "User already exists. Please login instead."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const user = new UserModel({
            name,
            email,
            password: hashedPassword,
        });

        await user.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({
            error: "Internal server error"
        });
    }
});

module.exports = { SignupRouter };
