const mongoose = require("mongoose")

const usersSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    password: String,
    dateCreated: {type: date, default: Date.now},
    dateUpdated: {type: date, default: Date.now}
})