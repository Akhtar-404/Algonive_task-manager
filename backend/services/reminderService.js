const cron = require('node-cron');
const nodemailer = require('nodemailer');
const Task = require('../models/Task');
const User = require('../models/User');

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

// Send email notification
const sendEmail = async (to, subject, html) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.log('Email credentials not configured. Skipping email notification.');
      return false;
    }

    const transporter = createTransporter();
    
    await transporter.sendMail({
      from: `"Task Manager" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });

    console.log(`Email sent to ${to}`);
    return true;
  } catch (error) {
    console.error('Email sending error:', error.message);
    return false;
  }
};

// Check for upcoming deadlines and send reminders
const checkDeadlines = async () => {
  try {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(23, 59, 59, 999);

    // Find tasks due within 24 hours that haven't been completed
    const upcomingTasks = await Task.find({
      status: { $ne: 'completed' },
      dueDate: { $gte: now, $lte: tomorrow },
      reminderSent: false
    })
    .populate('assignedTo', 'name email notificationPreferences')
    .populate('createdBy', 'name');

    console.log(`Found ${upcomingTasks.length} tasks with upcoming deadlines`);

    for (const task of upcomingTasks) {
      if (task.assignedTo.notificationPreferences?.deadlineReminders && 
          task.assignedTo.notificationPreferences?.email) {
        
        const hoursUntilDue = Math.round((new Date(task.dueDate) - now) / (1000 * 60 * 60));
        
        const emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #ff6b6b;">⏰ Task Deadline Reminder</h2>
            <p>Hello <strong>${task.assignedTo.name}</strong>,</p>
            <p>This is a friendly reminder that the following task is due soon:</p>
            
            <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #333;">${task.title}</h3>
              ${task.description ? `<p style="color: #666;">${task.description}</p>` : ''}
              <p><strong>Priority:</strong> <span style="text-transform: capitalize;">${task.priority}</span></p>
              <p><strong>Due Date:</strong> ${new Date(task.dueDate).toLocaleString()}</p>
              <p><strong>Time Remaining:</strong> ${hoursUntilDue} hours</p>
              <p><strong>Created By:</strong> ${task.createdBy.name}</p>
            </div>
            
            <p>Please ensure this task is completed on time.</p>
            <p>
              <a href="${process.env.FRONTEND_URL}/tasks/${task._id}" 
                 style="background-color: #4CAF50; color: white; padding: 10px 20px; 
                        text-decoration: none; border-radius: 5px; display: inline-block;">
                View Task
              </a>
            </p>
            
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
            <p style="color: #999; font-size: 12px;">
              This is an automated reminder from Task Manager. 
              You can update your notification preferences in your account settings.
            </p>
          </div>
        `;

        const emailSent = await sendEmail(
          task.assignedTo.email,
          `⏰ Reminder: "${task.title}" due in ${hoursUntilDue} hours`,
          emailHtml
        );

        if (emailSent) {
          task.reminderSent = true;
          await task.save();
        }
      }
    }
  } catch (error) {
    console.error('Deadline check error:', error);
  }
};

// Check for overdue tasks and send notifications
const checkOverdueTasks = async () => {
  try {
    const now = new Date();

    const overdueTasks = await Task.find({
      status: { $ne: 'completed' },
      dueDate: { $lt: now }
    })
    .populate('assignedTo', 'name email notificationPreferences')
    .populate('createdBy', 'name');

    console.log(`Found ${overdueTasks.length} overdue tasks`);

    // Group overdue tasks by user
    const tasksByUser = {};
    for (const task of overdueTasks) {
      const userId = task.assignedTo._id.toString();
      if (!tasksByUser[userId]) {
        tasksByUser[userId] = {
          user: task.assignedTo,
          tasks: []
        };
      }
      tasksByUser[userId].tasks.push(task);
    }

    // Send summary emails
    for (const userId in tasksByUser) {
      const { user, tasks } = tasksByUser[userId];
      
      if (user.notificationPreferences?.email) {
        const taskList = tasks.map(task => {
          const daysOverdue = Math.floor((now - new Date(task.dueDate)) / (1000 * 60 * 60 * 24));
          return `
            <li style="margin-bottom: 15px;">
              <strong>${task.title}</strong><br>
              <span style="color: #666;">Due: ${new Date(task.dueDate).toLocaleDateString()}</span>
              <span style="color: #ff6b6b; margin-left: 10px;">(${daysOverdue} day${daysOverdue !== 1 ? 's' : ''} overdue)</span>
            </li>
          `;
        }).join('');

        const emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #ff6b6b;">⚠️ Overdue Tasks Summary</h2>
            <p>Hello <strong>${user.name}</strong>,</p>
            <p>You have <strong>${tasks.length}</strong> overdue task${tasks.length !== 1 ? 's' : ''} that require your attention:</p>
            
            <ul style="background-color: #fff3cd; padding: 20px; border-radius: 5px; margin: 20px 0;">
              ${taskList}
            </ul>
            
            <p>Please update these tasks as soon as possible.</p>
            <p>
              <a href="${process.env.FRONTEND_URL}/tasks?filter=overdue" 
                 style="background-color: #ff6b6b; color: white; padding: 10px 20px; 
                        text-decoration: none; border-radius: 5px; display: inline-block;">
                View Overdue Tasks
              </a>
            </p>
          </div>
        `;

        await sendEmail(
          user.email,
          `⚠️ You have ${tasks.length} overdue task${tasks.length !== 1 ? 's' : ''}`,
          emailHtml
        );
      }
    }
  } catch (error) {
    console.error('Overdue tasks check error:', error);
  }
};

// Initialize cron jobs
const initializeScheduler = () => {
  // Check for upcoming deadlines every hour
  cron.schedule('0 * * * *', () => {
    console.log('Running deadline reminder check...');
    checkDeadlines();
  });

  // Check for overdue tasks every day at 9 AM
  cron.schedule('0 9 * * *', () => {
    console.log('Running overdue tasks check...');
    checkOverdueTasks();
  });

  console.log('Deadline reminder scheduler initialized');
};

module.exports = { initializeScheduler, checkDeadlines, sendEmail };
