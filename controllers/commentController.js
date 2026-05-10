const Models = require('../models');

//creates comment
const createComment = (data, res) => {
  console.log(data);
  new Models.Comment(data)
    .save()
    .then((data) => res.send({result: 200, data: data}))
    .catch((err) => {
      console.log(err);
      res.send({result: 500, error: err.message});
    });
};


//update comment
const updateComment = (req, res) => {
console.log(req.body)
Models.Comment.findByIdAndUpdate(req.params.id, req.body, { new:
true })
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

const deleteComment = (req, res) => {
// deletes the comment matching the id from the params
Models.Comment.findByIdAndDelete(req.params.id)
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

const findComment = (req, res) => {
  Models.Comment.findById(req.params.id)
  .then(data => res.send({result: 200, data: data}))
  .catch(err => {
    console.log(err);
    res.send({result: 500, error: err.message});
  })
}

module.exports = {
    createComment,
    updateComment,
    deleteComment,
    findComment
}