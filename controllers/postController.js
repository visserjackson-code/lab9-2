const models = require("../models");

const createPost = (data, res) => {
  console.log(data);
  new models.Post(data)
    .save()
    .then((data) => res.send({result: 200, data: data}))
    .catch((err) => {
      console.log(err);
      res.send({result: 500, error: err.message});
    });
};

module.exports = {
    createPost
}