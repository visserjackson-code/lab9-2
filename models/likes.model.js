const mongoose = require("mongoose")

const likesSchema = new mongoose.Schema({
    postID: Number,
    userID: Number,
    likedAt: {type: date, default: Date.now}
})