# Quick Start Guide - Task Manager

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```powershell
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 2: Setup Environment

```powershell
# Copy environment template
Copy-Item .env.example .env
```

Edit `.env` file - **IMPORTANT:** Change the JWT_SECRET!

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=change_this_to_a_random_secure_string
FRONTEND_URL=http://localhost:3000
```

### Step 3: Start MongoDB

```powershell
# Start MongoDB service
net start MongoDB
```

### Step 4: Run the Application

```powershell
# Start both backend and frontend
npm run dev:all
```

**Or run separately:**

Terminal 1 (Backend):
```powershell
npm run dev
```

Terminal 2 (Frontend):
```powershell
npm run client
```

### Step 5: Access the App

Open your browser to: **http://localhost:3000**

## 📝 First Steps in the App

1. **Register** a new account
   - Click "Sign up"
   - Enter your details
   - Create a team name (e.g., "MyTeam")

2. **Create a Task**
   - Go to "Tasks"
   - Click "New Task"
   - Fill in the details and assign to yourself

3. **Explore Features**
   - Check the Dashboard for statistics
   - Update task status
   - Add comments
   - Filter and search tasks

## 🎯 Key Features

- ✅ User authentication (sign-up/login)
- ✅ Create and assign tasks
- ✅ Update task status (pending, in-progress, completed)
- ✅ Set deadlines and priorities
- ✅ Add comments to tasks
- ✅ Filter and search tasks
- ✅ Dashboard with statistics
- ✅ Email reminders for deadlines (optional)
- ✅ Team collaboration

## 🔧 Troubleshooting

**MongoDB not starting?**
```powershell
mongod --dbpath="C:\data\db"
```

**Port already in use?**
```powershell
# Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Need help?** Check the full README.md for detailed documentation.

## 📧 Email Notifications (Optional)

To enable deadline reminders, add to `.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

## 🎉 You're Ready!

Visit **http://localhost:3000** and start managing your tasks!
