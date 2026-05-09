const createPost = (data, res) => {
  console.log(data);
  new Models.Posts(data)
    .save()
    .then((data) => res.send({result: 200, data: data}))
    .catch((err) => {
      console.log(err);
      res.send({result: 500, error: err.message});
    });
};