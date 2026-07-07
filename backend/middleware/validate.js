function validateTodo(req, res, next) {
  if (
    req.body === undefined ||
    req.body === null ||
    typeof req.body.text !== 'string' ||
    req.body.text.trim().length === 0
  ) {
    return res.status(400).json({ success: false, message: 'Text is required' });
  }
  next();
}

module.exports = { validateTodo };