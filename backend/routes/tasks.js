const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

// @route   GET /api/tasks
// @desc    Get all tasks for user's team
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { status, assignedTo, priority, search, sortBy } = req.query;
    
    // Build query
    const query = { team: req.user.team };
    
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (assignedTo) query.assignedTo = assignedTo;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Sort options
    let sort = {};
    switch (sortBy) {
      case 'dueDate':
        sort = { dueDate: 1 };
        break;
      case 'priority':
        sort = { priority: -1 };
        break;
      case 'recent':
        sort = { createdAt: -1 };
        break;
      default:
        sort = { createdAt: -1 };
    }

    const tasks = await Task.find(query)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email')
      .populate('comments.user', 'name email avatar')
      .sort(sort);

    res.json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching tasks' 
    });
  }
});

// @route   GET /api/tasks/:id
// @desc    Get single task by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email')
      .populate('comments.user', 'name email avatar');

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    // Check if task belongs to user's team
    if (task.team !== req.user.team) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    res.json({
      success: true,
      task
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching task' 
    });
  }
});

// @route   POST /api/tasks
// @desc    Create a new task
// @access  Private
router.post('/', [
  auth,
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('assignedTo').notEmpty().withMessage('Task must be assigned to a user'),
  body('dueDate').isISO8601().withMessage('Valid due date is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { title, description, assignedTo, dueDate, priority, tags } = req.body;

    // Verify assigned user exists and is in the same team
    const assignedUser = await User.findById(assignedTo);
    if (!assignedUser || assignedUser.team !== req.user.team) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid user assignment' 
      });
    }

    const task = new Task({
      title,
      description,
      assignedTo,
      createdBy: req.user._id,
      dueDate,
      priority: priority || 'medium',
      team: req.user.team,
      tags: tags || []
    });

    await task.save();

    const populatedTask = await Task.findById(task._id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email');

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task: populatedTask
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error creating task' 
    });
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update a task
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    // Check if task belongs to user's team
    if (task.team !== req.user.team) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    const { title, description, status, priority, assignedTo, dueDate, tags } = req.body;

    // If assignedTo is being changed, verify the user
    if (assignedTo && assignedTo !== task.assignedTo.toString()) {
      const assignedUser = await User.findById(assignedTo);
      if (!assignedUser || assignedUser.team !== req.user.team) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid user assignment' 
        });
      }
    }

    // Update fields
    if (title) task.title = title;
    if (description !== undefined) task.description = description;
    if (status) task.status = status;
    if (priority) task.priority = priority;
    if (assignedTo) task.assignedTo = assignedTo;
    if (dueDate) task.dueDate = dueDate;
    if (tags) task.tags = tags;

    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email');

    res.json({
      success: true,
      message: 'Task updated successfully',
      task: updatedTask
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error updating task' 
    });
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    // Check if task belongs to user's team
    if (task.team !== req.user.team) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    // Only creator or admin can delete
    if (task.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Only task creator or admin can delete tasks' 
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error deleting task' 
    });
  }
});

// @route   POST /api/tasks/:id/comments
// @desc    Add a comment to a task
// @access  Private
router.post('/:id/comments', [
  auth,
  body('text').trim().notEmpty().withMessage('Comment text is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    if (task.team !== req.user.team) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    task.comments.push({
      user: req.user._id,
      text: req.body.text
    });

    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate('comments.user', 'name email avatar');

    res.json({
      success: true,
      message: 'Comment added successfully',
      comments: updatedTask.comments
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error adding comment' 
    });
  }
});

// @route   GET /api/tasks/stats/dashboard
// @desc    Get task statistics for dashboard
// @access  Private
router.get('/stats/dashboard', auth, async (req, res) => {
  try {
    const teamTasks = await Task.find({ team: req.user.team });
    const myTasks = await Task.find({ 
      team: req.user.team, 
      assignedTo: req.user._id 
    });

    const stats = {
      total: teamTasks.length,
      pending: teamTasks.filter(t => t.status === 'pending').length,
      inProgress: teamTasks.filter(t => t.status === 'in-progress').length,
      completed: teamTasks.filter(t => t.status === 'completed').length,
      myTasks: {
        total: myTasks.length,
        pending: myTasks.filter(t => t.status === 'pending').length,
        inProgress: myTasks.filter(t => t.status === 'in-progress').length,
        completed: myTasks.filter(t => t.status === 'completed').length
      },
      overdue: teamTasks.filter(t => 
        t.status !== 'completed' && new Date(t.dueDate) < new Date()
      ).length
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching statistics' 
    });
  }
});

module.exports = router;
