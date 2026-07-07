const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/todoController');
const { validateTodo } = require('../middleware/validate');

router.patch('/clear-completed', ctrl.clearCompleted);
router.patch('/toggle-all', ctrl.toggleAll);

router.get('/', ctrl.getAll);
router.post('/', validateTodo, ctrl.create);
router.put('/:id', validateTodo, ctrl.update);
router.patch('/:id/toggle', ctrl.toggleOne);
router.delete('/:id', ctrl.remove);

module.exports = router;
