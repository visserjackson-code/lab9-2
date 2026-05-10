let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");


router.post("/create", (req, res) => {
    Controllers.postController.createPost(req.body, res);
})

router.get("/" , (req, res) => {
    Controllers.postController.getPosts(res);
})

router.put("/:id", (req, res) => {
    Controllers.postController.updatePost(req, res);
})

router.delete("/:id", (req, res) => {
    Controllers.postController.deletePost(req, res);
})

router.get("/:id", (req, res) => {
    Controllers.postController.findPost(req, res);
})


module.exports = router;