const mongoose = require("mongoose")

const usersSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    password: String,
    dateCreated: {type: Date, default: Date.now},
    dateUpdated: {type: Date, default: Date.now}
})

module.exports = mongoose.model("user", usersSchema);