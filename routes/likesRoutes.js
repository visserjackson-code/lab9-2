let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");

//create like

router.post("/create", (req, res) => {
    Controllers.likeController.createLike(req.body, res);
})

router.delete("/:id", (req, res) => {
    Controllers.likeController.deleteLike(req, res);
})

module.exports = router;