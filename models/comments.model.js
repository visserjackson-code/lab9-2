const mongoose = require("mongoose")

const commentsSchema = new mongoose.Schema({
    userID: Number,
    postID: Number,
    comment: String,
    dateCreated: {type: date, default: Date.now},
    dateUpdated: {type: date, default: Date.now}
})