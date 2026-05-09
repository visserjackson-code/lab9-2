const mongoose = require("mongoose")

const postsSchema = new mongoose.Schema({
    title: String,
    description: String,
    image: String,
    userID: Number,
    dateCreated: {type: Date, default: Date.now},
    dateUpdated: {type: Date, default: Date.now}
})

module.exports = mongoose.model("post", postsSchema);


