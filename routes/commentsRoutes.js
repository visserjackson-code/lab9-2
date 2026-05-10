let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");


router.post("/create", (req, res) => {
    Controllers.commentController.createComment(req.body, res);
})


router.put("/:id", (req, res) => {
    Controllers.commentController.updateComment(req, res);
})

router.delete("/:id", (req, res) => {
    Controllers.commentController.deleteComment(req, res);
})

router.get("/:id", (req, res) => {
    Controllers.commentController.findComment(req, res)
})

module.exports = router;