const express = require('express');
const router = express.Router();

router.get('/', function (req, res, next) {
  const view = 'about';
  const model = { title: 'About' };
  res.render(view, model);
});

module.exports = router;
