const { Router } = require("express");
const { Authenticate } = require("../middleware/Auth.middleweare");
const { BmiModel } = require("../model/Bmi.model");

const GetHistoryRouter = Router();

GetHistoryRouter.get("/", Authenticate, async (req, res) => {
    try {
        const user_id = req.body.user_id;

        const history = await BmiModel.find({ user_id })
            .sort({ createdAt: -1 }) // Most recent first
            .select('height weight bmi category createdAt');

        res.status(200).json({
            history,
            count: history.length
        });

    } catch (error) {
        console.error("History fetch error:", error);
        res.status(500).json({
            error: "Internal server error"
        });
    }
});

module.exports = { GetHistoryRouter };
