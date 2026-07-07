const Todo = require('../models/Todo');

async function getAll(req, res, next) {
  try {
    const todos = await Todo.find({}).sort({ createdAt: -1 });
    res.json({ success: true, todos });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const todo = await Todo.create(req.body);
    res.status(201).json({ success: true, todo });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    res.json({ success: true, todo });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
}

async function toggleOne(req, res, next) {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    todo.completed = !todo.completed;
    await todo.save();
    res.json({ success: true, todo });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

async function clearCompleted(req, res, next) {
  try {
    await Todo.deleteMany({ completed: true });
    res.json({ success: true, message: 'Completed todos cleared' });
  } catch (err) {
    next(err);
  }
}

async function toggleAll(req, res, next) {
  try {
    const completedCount = await Todo.countDocuments({ completed: true });
    const totalCount = await Todo.countDocuments({});
    const target = completedCount === totalCount ? false : true;
    await Todo.updateMany({}, { $set: { completed: target } });
    res.json({ success: true, message: 'All todos toggled' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, create, update, toggleOne, remove, clearCompleted, toggleAll };
