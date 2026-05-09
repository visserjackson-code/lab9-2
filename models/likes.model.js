const mongoose = require("mongoose")

const likesSchema = new mongoose.Schema({
    postID: Number,
    userID: Number,
    likedAt: {type: Date, default: Date.now}
})

module.exports = mongoose.model("like", likesSchema);