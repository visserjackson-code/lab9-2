const Models = require('../models');

//creates like
const createLike = (data, res) => {
  console.log(data);
  new Models.Like(data)
    .save()
    .then((data) => res.send({result: 200, data: data}))
    .catch((err) => {
      console.log(err);
      res.send({result: 500, error: err.message});
    });
};

const deleteLike = (req, res) => {
// deletes the like matching the id from the params
Models.Like.findByIdAndDelete(req.params.id)
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

module.exports = {
    createLike,
    deleteLike
}