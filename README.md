# Task Manager - Collaborative Task Management Application

A comprehensive task management web application designed for small teams and startups to assign, track, and manage daily work efficiently.

## 🌟 Features

### ✅ Implemented Features

- **User Authentication**
  - Secure sign-up and login functionality
  - JWT-based authentication
  - Password hashing with bcrypt
  - Team-based user organization

- **Task Management**
  - Create, read, update, and delete tasks
  - Assign tasks to team members
  - Set task priorities (low, medium, high, urgent)
  - Track task status (pending, in-progress, completed)
  - Add descriptions and comments to tasks
  - Filter and search tasks

- **Task Status Updates**
  - Mark tasks as pending, in progress, or completed
  - Visual status indicators
  - Real-time status changes

- **Deadline Management**
  - Set due dates for tasks
  - Visual indicators for overdue tasks
  - Automated email reminders for upcoming deadlines
  - Daily overdue task summaries

- **Team Collaboration**
  - Team member visibility
  - Task assignment to team members
  - Comment system for task discussions
  - Activity tracking

- **Dashboard & Analytics**
  - Task statistics overview
  - Personal task metrics
  - Team performance insights
  - Overdue task tracking

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **node-cron** - Task scheduling for reminders
- **nodemailer** - Email notifications

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **date-fns** - Date formatting
- **lucide-react** - Icon library
- **react-hot-toast** - Notifications

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (v4.4 or higher)

## 🚀 Installation & Setup

### 1. Clone or Navigate to the Project

```powershell
cd C:\Users\AKHTAR\ALGO\task-manager
```

### 2. Install Backend Dependencies

```powershell
npm install
```

### 3. Install Frontend Dependencies

```powershell
cd frontend
npm install
cd ..
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```powershell
Copy-Item .env.example .env
```

Edit the `.env` file with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/taskmanager

# JWT Secret (change this!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Email Configuration (optional, for deadline reminders)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### 5. Start MongoDB

Make sure MongoDB is running on your system:

```powershell
# If MongoDB is installed as a service
net start MongoDB

# Or start manually
mongod --dbpath="path\to\your\data\directory"
```

### 6. Run the Application

#### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend:**
```powershell
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
npm run client
```

#### Option 2: Run Both Concurrently
```powershell
npm run dev:all
```

### 7. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

## 📱 Usage Guide

### First Time Setup

1. **Register an Account**
   - Navigate to http://localhost:3000
   - Click "Sign up"
   - Fill in your details (name, email, password, team name)
   - Click "Sign Up"

2. **Create Your First Task**
   - Go to "Tasks" from the navigation
   - Click "New Task"
   - Fill in task details:
     - Title (required)
     - Description (optional)
     - Assign to team member (required)
     - Due date (required)
     - Priority level
   - Click "Create Task"

3. **Manage Tasks**
   - View all tasks in the Tasks page
   - Filter by status, team member, or search by keyword
   - Click on a task to view details
   - Update task status, add comments
   - Edit or delete tasks as needed

4. **Monitor Progress**
   - Check the Dashboard for overview statistics
   - Track personal and team progress
   - Monitor overdue tasks

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/auth/team-members` - Get team members

### Tasks
- `GET /api/tasks` - Get all tasks (with filters)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/comments` - Add comment
- `GET /api/tasks/stats/dashboard` - Get statistics

## 📧 Email Notification Setup (Optional)

To enable deadline reminders:

1. **Gmail Setup:**
   - Enable 2-Factor Authentication on your Gmail account
   - Generate an App Password:
     - Go to Google Account settings
     - Security → 2-Step Verification → App passwords
     - Generate a password for "Mail"
   - Use this password in the `.env` file

2. **Update .env:**
```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_character_app_password
```

3. **Notification Schedule:**
   - Deadline reminders: Every hour (checks for tasks due within 24 hours)
   - Overdue summaries: Daily at 9 AM

## 🗂️ Project Structure

```
task-manager/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── User.js              # User model
│   │   └── Task.js              # Task model
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── tasks.js             # Task routes
│   ├── middleware/
│   │   └── auth.js              # Auth middleware
│   ├── services/
│   │   └── reminderService.js   # Email reminder service
│   └── server.js                # Express server
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Layout.js        # Main layout
│       │   └── PrivateRoute.js  # Protected routes
│       ├── context/
│       │   └── AuthContext.js   # Auth state management
│       ├── pages/
│       │   ├── Login.js         # Login page
│       │   ├── Register.js      # Registration page
│       │   ├── Dashboard.js     # Dashboard page
│       │   ├── Tasks.js         # Tasks list page
│       │   └── TaskDetail.js    # Task detail page
│       ├── services/
│       │   └── api.js           # API service
│       ├── App.js               # Main app component
│       ├── index.js             # Entry point
│       └── index.css            # Global styles
├── .env.example                 # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🔒 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token-based authentication
- Protected API routes with middleware
- Token expiration (7 days)
- Input validation with express-validator
- CORS configuration
- Secure password requirements (minimum 6 characters)

## 🎨 UI Features

- Responsive design for mobile and desktop
- Clean and modern interface
- Color-coded task priorities and statuses
- Visual indicators for overdue tasks
- Toast notifications for user actions
- Loading states and error handling
- Empty state illustrations

## 🧪 Testing the Application

### Test User Accounts

Create test accounts with different team names to test team isolation:

```
Team A Users:
- alice@example.com (Team: alpha)
- bob@example.com (Team: alpha)

Team B Users:
- charlie@example.com (Team: beta)
- diana@example.com (Team: beta)
```

### Test Scenarios

1. **User Registration & Login**
   - Register multiple users with same team
   - Login with correct/incorrect credentials
   - Verify JWT token storage

2. **Task Management**
   - Create tasks with various priorities
   - Assign tasks to team members
   - Update task status
   - Add comments
   - Delete tasks

3. **Filtering & Search**
   - Filter by status
   - Filter by assignee
   - Search by keyword
   - Combine multiple filters

4. **Deadline Testing**
   - Create tasks with past due dates (should show as overdue)
   - Create tasks due within 24 hours
   - Check email notifications (if configured)

## 🚨 Troubleshooting

### MongoDB Connection Issues
```powershell
# Check if MongoDB is running
Get-Service MongoDB

# Start MongoDB service
net start MongoDB
```

### Port Already in Use
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

### Frontend Not Loading
```powershell
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
cd frontend
Remove-Item node_modules -Recurse -Force
npm install
```

### CORS Issues
- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- Check that CORS is properly configured in `server.js`

## 🔄 Development Workflow

### Adding New Features

1. **Backend:**
   - Add new routes in `backend/routes/`
   - Update models in `backend/models/`
   - Add middleware if needed in `backend/middleware/`

2. **Frontend:**
   - Create new components in `src/components/`
   - Add new pages in `src/pages/`
   - Update API calls in `src/services/api.js`
   - Add routes in `src/App.js`

### Code Style

- Use meaningful variable names
- Add comments for complex logic
- Follow React hooks best practices
- Use async/await for asynchronous operations
- Handle errors gracefully with try-catch

## 📦 Production Deployment

### Build Frontend
```powershell
cd frontend
npm run build
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use strong `JWT_SECRET`
- Configure proper MongoDB URI
- Set up email credentials
- Update `FRONTEND_URL`

### Recommended Hosting
- **Frontend:** Vercel, Netlify, or AWS S3
- **Backend:** Heroku, AWS EC2, or DigitalOcean
- **Database:** MongoDB Atlas

## 🤝 Contributing

This is a portfolio project, but suggestions are welcome!

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 📞 Support

For issues or questions:
- Check the troubleshooting section
- Review the API documentation
- Examine console logs for error messages

## 🎯 Future Enhancements

Potential features for future versions:
- File attachments for tasks
- Task templates
- Recurring tasks
- Time tracking
- Sprint planning
- Gantt chart view
- Mobile app
- Real-time notifications with WebSockets
- Advanced analytics and reporting
- Integration with third-party tools (Slack, email, etc.)
- Task dependencies
- Subtasks
- Labels and custom fields
- Activity log and audit trail

---

**Built with ❤️ for efficient team collaboration**
