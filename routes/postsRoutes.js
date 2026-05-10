let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");

//create post based on userID

router.post("/create", (req, res) => {
    Controllers.postController.createPost(req.body, res);
})

module.exports = router;