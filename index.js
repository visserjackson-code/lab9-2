const express = require('express');
const mongoose = require('mongoose');
const PORT = 3001;

const app = express();

app.use(express.json());

let usersRoutes = require("./routes/usersRoutes");
app.use("/api/users", usersRoutes);

let postsRoutes = require("./routes/postsRoutes")
app.use("/api/posts", postsRoutes);

let likesRoutes = require("./routes/likesRoutes");
app.use("/api/likes", likesRoutes);


app.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
})

mongoose.connect("mongodb://localhost:27017/blogApp")
.then(() => {
    console.log("Connected to database");
})
.catch(() => {
    console.error("Error connecting to database");
})



