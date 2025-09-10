router.get('/about', function (req, res, next) {
  const view = 'about';
  const model = { title: 'About' };
  res.render(view, model);
});
