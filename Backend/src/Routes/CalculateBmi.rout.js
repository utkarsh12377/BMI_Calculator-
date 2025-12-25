const { Router } = require("express");
const { Authenticate } = require("../middleware/Auth.middleweare");
const { BmiModel } = require("../model/Bmi.model");

const CalculateBMIRouter = Router();

// Function to calculate BMI and category
const calculateBMI = (height, weight) => {
    const bmi = weight / (height * height);
    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal weight';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    return { bmi: Math.round(bmi * 10) / 10, category };
};

// Temporary route for testing without authentication
CalculateBMIRouter.post("/test", async (req, res) => {
    try {
        const { height, weight } = req.body;

        // Validation
        if (!height || !weight) {
            return res.status(400).json({
                error: "Height and weight are required"
            });
        }

        if (height <= 0 || weight <= 0) {
            return res.status(400).json({
                error: "Height and weight must be positive numbers"
            });
        }

        // Convert height from feet to meters if needed (assuming input is in feet)
        const heightInMeters = height * 0.3048;

        if (heightInMeters < 0.5 || heightInMeters > 3.0) {
            return res.status(400).json({
                error: "Height must be between 1.64 feet (0.5m) and 9.84 feet (3m)"
            });
        }

        if (weight < 20 || weight > 500) {
            return res.status(400).json({
                error: "Weight must be between 20kg and 500kg"
            });
        }

        const { bmi, category } = calculateBMI(heightInMeters, weight);

        res.status(200).json({
            message: "BMI calculated successfully",
            bmi,
            category,
            height: heightInMeters,
            weight
        });

    } catch (error) {
        console.error("BMI calculation error:", error);
        res.status(500).json({
            error: "Internal server error"
        });
    }
});

CalculateBMIRouter.post("/", Authenticate, async (req, res) => {
    try {
        const { height, weight } = req.body;
        const user_id = req.body.user_id;

        // Validate inputs
        if (!height || !weight || !user_id) {
            return res.status(400).json({
                error: "Height, weight, and user_id are required"
            });
        }

        if (height <= 0 || weight <= 0) {
            return res.status(400).json({
                error: "Height and weight must be positive numbers"
            });
        }

        // Convert height from feet to meters if needed (assuming input is in feet)
        const heightInMeters = height * 0.3048;

        if (heightInMeters < 0.5 || heightInMeters > 3.0) {
            return res.status(400).json({
                error: "Height must be between 1.64 feet (0.5m) and 9.84 feet (3m)"
            });
        }

        if (weight < 20 || weight > 500) {
            return res.status(400).json({
                error: "Weight must be between 20kg and 500kg"
            });
        }

        const { bmi, category } = calculateBMI(heightInMeters, weight);

        const bmiData = new BmiModel({
            height: heightInMeters,
            weight,
            bmi,
            category,
            user_id
        });

        await bmiData.save();

        res.status(201).json({
            message: "BMI calculated successfully",
            bmi,
            category,
            height: heightInMeters,
            weight
        });

    } catch (error) {
        console.error("BMI calculation error:", error);
        res.status(500).json({
            error: "Internal server error"
        });
    }
});

module.exports = { CalculateBMIRouter };