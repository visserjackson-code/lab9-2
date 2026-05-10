const Models = require("../models");

//finds all posts
const getPosts = (res) => {
  Models.Post.find({})
    .then((data) => res.send({result: 200, data: data}))
    .catch((err) => {
      console.log(err);
      res.send({result: 500, error: err.message});
    });
};

//creates post
const createPost = (data, res) => {
  console.log(data);
  new Models.Post(data)
    .save()
    .then((data) => res.send({result: 200, data: data}))
    .catch((err) => {
      console.log(err);
      res.send({result: 500, error: err.message});
    });
};


//update post
const updatePost = (req, res) => {
console.log(req.body)
Models.Post.findByIdAndUpdate(req.params.id, req.body, { new:
true })
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}
const deletePost = (req, res) => {
// deletes the post matching the id from the params
Models.Post.findByIdAndDelete(req.params.id)
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

const findPost = (req, res) => {
  Models.Post.findById(req.params.id)
  .then(data => res.send({result: 200, data: data}))
  .catch(err => {
    console.log(err);
    res.send({result: 500, error: err.message});
  })
}

module.exports = {
    getPosts,
    createPost,
    updatePost,
    deletePost,
    findPost
}