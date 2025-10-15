const Task = require('../models/Task');
const { publishTaskEvent } = require('../events/taskPublisher');

exports.createTask = async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();

    await publishTaskEvent('task.created', {
      taskId: task._id,
      title: task.title,
      userId: task.userId
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const { userId } = req.query;
    const tasks = await Task.find({ userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.body.userId },
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await publishTaskEvent('task.updated', {
      taskId: task._id,
      title: task.title,
      status: task.status,
      userId: task.userId
    });

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.query;

    const task = await Task.findOneAndDelete({ _id: id, userId });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await publishTaskEvent('task.deleted', {
      taskId: task._id,
      userId: task.userId
    });

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};