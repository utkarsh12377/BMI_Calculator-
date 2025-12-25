
const jwt = require('jsonwebtoken');
require("dotenv").config();

const Authenticate = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1] || req.headers.token;

        if (!token) {
            return res.status(401).json({
                error: "Access denied. No token provided."
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || process.env.PRIVATE_KEY);

        if (!decoded || !decoded.user_id) {
            return res.status(401).json({
                error: "Invalid token"
            });
        }

        req.body.user_id = decoded.user_id;
        next();
    } catch (error) {
        console.error("Authentication error:", error);
        return res.status(401).json({
            error: "Invalid token"
        });
    }
};

module.exports = { Authenticate };


