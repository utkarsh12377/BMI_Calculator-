const mongoose = require("mongoose");

const BmiSchema = mongoose.Schema({
    height: {
        type: Number,
        required: true,
        min: 0.5,
        max: 3.0 // reasonable height range in meters
    },
    weight: {
        type: Number,
        required: true,
        min: 20,
        max: 500 // reasonable weight range in kg
    },
    bmi: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Underweight', 'Normal weight', 'Overweight', 'Obese']
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
}, { timestamps: true });

const BmiModel = mongoose.model("BMIdata", BmiSchema);
module.exports = { BmiModel };