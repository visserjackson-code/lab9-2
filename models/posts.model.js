const mongoose = require("mongoose")

const postsSchema = new mongoose.Schema({
    title: String,
    description: String,
    image: String,
    userID: Number,
    dateCreated: {type: date, default: Date.now},
    dateUpdated: {type: date, default: Date.now}
})
