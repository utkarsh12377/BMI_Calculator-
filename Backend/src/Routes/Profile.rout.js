const { Router } = require("express");
const { Authenticate } = require("../middleware/Auth.middleweare");
const { UserModel } = require("../model/UserModel");

const ProfileRouter = Router();

ProfileRouter.get("/", Authenticate, async (req, res) => {
    try {
        const user_id = req.body.user_id;

        const user = await UserModel.findById(user_id).select('-password');

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.status(200).json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Profile fetch error:", error);
        res.status(500).json({
            error: "Internal server error"
        });
    }
});

module.exports = { ProfileRouter };