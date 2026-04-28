# Quick Setup Guide

## Prerequisites Checklist
- [ ] Node.js installed (v14 or higher)
- [ ] MongoDB installed and running (or MongoDB Atlas account)
- [ ] npm or yarn installed

## Step-by-Step Setup

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy the content below)
# Windows: type nul > .env
# Linux/Mac: touch .env

# Add the following to .env file:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/movie-management

# For MongoDB Atlas, use:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/movie-management

# Start the backend server
npm run dev
```

**Expected output:** Server is running on port 5000

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

**Expected output:** Browser opens at http://localhost:3000

### 3. Verify Installation

1. Backend should show: "MongoDB Connected" and "Server is running on port 5000"
2. Frontend should open in browser showing the Movie Management System
3. You should see "Movie Collection" page (initially empty)

## Troubleshooting

### MongoDB Connection Issues
- **Local MongoDB**: Make sure MongoDB service is running
  - Windows: Check Services, start MongoDB service
  - Mac/Linux: `sudo systemctl start mongod` or `brew services start mongodb-community`
- **MongoDB Atlas**: Verify connection string is correct and IP is whitelisted

### Port Already in Use
- Change PORT in backend/.env to a different port (e.g., 5001)
- Update frontend proxy in frontend/vite.config.js if needed

### Dependencies Installation Fails
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
- Use `npm install --legacy-peer-deps` if peer dependency issues occur

### CORS Errors
- Make sure backend is running on port 5000
- Check that CORS is enabled in backend/server.js (already included)

## First Steps After Setup

1. Click "Add Movie" to create your first movie
2. Fill in the form (only Title is required)
3. View your movie in the list
4. Try search and sort features
5. Edit or delete movies as needed

## Need Help?

- Check the main README.md for detailed documentation
- Verify all files are in place (see README for project structure)
- Check console for error messages
- Ensure MongoDB is accessible

