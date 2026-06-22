const { Todo } = require('../models');
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user.id });
    res.json(todos);
  } catch (err) {
    console.error('Get todos error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createTodo = async (req, res) => {
  const { title, description, category, priority, dueDate } = req.body;

  try {
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const todo = await Todo.create({
      userId: req.user.id,
      title,
      description,
      category,
      priority,
      dueDate
    });

    res.status(201).json(todo);
  } catch (err) {
    console.error('Create todo error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateTodo = async (req, res) => {
  const { title, description, category, priority, completed, dueDate } = req.body;

  try {
    let todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    if (todo.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;
    if (priority !== undefined) updateData.priority = priority;
    if (completed !== undefined) {
      updateData.completed = completed;
      updateData.completedAt = completed ? new Date() : null;
    }
    if (dueDate !== undefined) updateData.dueDate = dueDate;

    todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    );

    res.json(todo);
  } catch (err) {
    console.error('Update todo error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    if (todo.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Todo.findByIdAndDelete(req.params.id);

    res.json({ message: 'Todo removed successfully' });
  } catch (err) {
    console.error('Delete todo error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};
