var express = require('express');
var router = express.Router();
// const dao = require('../DAO/MovieDAO');
const MovieController = require('../Controller/Moviecontroller');

/* GET home page. */
// router.get('/', function (req, res, next) {
//   const view = 'index';
//   const model = { title: 'Express' };
//   res.render(view, model);
// });

router.get('/', function (req, res, next) {
  MovieController.getFilms((err, films) => {
    if (err) return next(err);
    const view = 'index';
    const model = { title: 'Films', films: films };
    res.render(view, model);
  });
});



module.exports = router;
