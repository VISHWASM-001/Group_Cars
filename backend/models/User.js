const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        passwordHash: {
            type: String,
            required: true
        },

        sessionVersion: {
            type: Number,
            min: 0,
            default: 0,
            select: false
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
