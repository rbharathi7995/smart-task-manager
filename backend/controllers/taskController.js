const Task = require('../models/Task');

// @desc    Get user's tasks with search & filters
// @route   GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    const { search, status, priority, sortBy, order } = req.query;

    const query = { user: req.user._id };

    if (search && search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    if (status && status !== 'all') {
      if (!['pending', 'in-progress', 'completed'].includes(status)) {
        res.status(400);
        throw new Error('Invalid status filter specified');
      }
      query.status = status;
    }

    if (priority && priority !== 'all') {
      if (!['low', 'medium', 'high'].includes(priority)) {
        res.status(400);
        throw new Error('Invalid priority filter specified');
      }
      query.priority = priority;
    }

    let sortOption = { dueDate: 1 };
    if (sortBy === 'createdAt') {
      sortOption = { createdAt: order === 'desc' ? -1 : 1 };
    } else if (sortBy === 'priority') {
      sortOption = { priority: order === 'desc' ? -1 : 1 };
    } else if (sortBy === 'dueDate') {
      sortOption = { dueDate: order === 'desc' ? -1 : 1 };
    }

    const tasks = await Task.find(query).sort(sortOption);
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard metrics & summary
// @route   GET /api/tasks/dashboard
const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalTasks = await Task.countDocuments({ user: userId });
    const completedTasks = await Task.countDocuments({ user: userId, status: 'completed' });
    const pendingTasks = await Task.countDocuments({ user: userId, status: 'pending' });
    const inProgressTasks = await Task.countDocuments({ user: userId, status: 'in-progress' });
    const highPriorityTasks = await Task.countDocuments({ user: userId, priority: 'high' });

    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const upcomingTasks = await Task.find({ user: userId, status: { $ne: 'completed' } })
      .sort({ dueDate: 1 })
      .limit(5);

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      highPriorityTasks,
      completionRate,
      upcomingTasks
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to access this task');
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (!title || !title.trim()) {
      res.status(400);
      throw new Error('Task title is required');
    }

    if (title.trim().length > 100) {
      res.status(400);
      throw new Error('Title cannot exceed 100 characters');
    }

    if (!dueDate) {
      res.status(400);
      throw new Error('Please specify a valid due date');
    }

    if (priority && !['low', 'medium', 'high'].includes(priority)) {
      res.status(400);
      throw new Error('Priority must be low, medium, or high');
    }

    if (status && !['pending', 'in-progress', 'completed'].includes(status)) {
      res.status(400);
      throw new Error('Status must be pending, in-progress, or completed');
    }

    const task = await Task.create({
      user: req.user._id,
      title: title.trim(),
      description: description ? description.trim() : '',
      status: status || 'pending',
      priority: priority || 'medium',
      dueDate
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update task by ID
// @route   PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to update this task');
    }

    const { title, description, status, priority, dueDate } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        res.status(400);
        throw new Error('Title cannot be empty');
      }
      task.title = title.trim();
    }

    if (description !== undefined) {
      task.description = description.trim();
    }

    if (status !== undefined) {
      if (!['pending', 'in-progress', 'completed'].includes(status)) {
        res.status(400);
        throw new Error('Invalid status value');
      }
      task.status = status;
    }

    if (priority !== undefined) {
      if (!['low', 'medium', 'high'].includes(priority)) {
        res.status(400);
        throw new Error('Invalid priority value');
      }
      task.priority = priority;
    }

    if (dueDate !== undefined) {
      task.dueDate = dueDate;
    }

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete task by ID
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to delete this task');
    }

    await task.deleteOne();
    res.json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getDashboardStats,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
