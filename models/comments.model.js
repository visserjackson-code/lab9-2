const mongoose = require("mongoose")

const commentsSchema = new mongoose.Schema({
    userID: Number,
    postID: Number,
    comment: String,
    dateCreated: {type: Date, default: Date.now},
    dateUpdated: {type: Date, default: Date.now}
})

module.exports = mongoose.model("comment", commentsSchema);
