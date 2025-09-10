var express = require('express');
var router = express.Router();

router.get('/about', function (req, res, next) {
  const view = 'about';
  const model = { title: 'About' };
  res.render(view, model);
});

module.exports = router;
