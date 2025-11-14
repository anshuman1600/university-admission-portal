# Deployment Guide

## GitHub Repository Setup

### 1. Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `university-admission-portal`
3. Description: "University Admission Portal - MERN Stack Application"
4. Choose Public or Private
5. Click "Create repository"

### 2. Push to GitHub

After creating the repository, run these commands:

```bash
cd "c:\Users\LOQ\OneDrive\Desktop\University Admission Portal"

# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/university-admission-portal.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Backend Deployment (Render/Railway)

### Option 1: Render.com (Free)

1. Go to https://render.com
2. Sign up / Login
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Settings:
   - **Name:** university-portal-backend
   - **Root Directory:** backend
   - **Build Command:** npm install
   - **Start Command:** npm start
   - **Environment Variables:**
     ```
     MONGODB_URI=your_mongodb_atlas_connection_string
     PORT=5000
     ```
6. Click "Create Web Service"

### Option 2: Railway.app (Free)

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   PORT=5000
   ```
6. Railway will auto-deploy

---

## Frontend Deployment (Vercel/Netlify)

### Option 1: Vercel (Recommended)

1. Go to https://vercel.com
2. Sign up / Login with GitHub
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Settings:
   - **Framework Preset:** Create React App
   - **Root Directory:** frontend
   - **Build Command:** npm run build
   - **Output Directory:** build
   - **Environment Variables:**
     ```
     REACT_APP_API_URL=your_backend_url_from_render
     ```
6. Click "Deploy"

### Option 2: Netlify

1. Go to https://netlify.com
2. Sign up / Login
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub
5. Settings:
   - **Base directory:** frontend
   - **Build command:** npm run build
   - **Publish directory:** frontend/build
6. Click "Deploy site"

---

## Frontend Environment Variable Setup

After backend is deployed, update frontend API URL:

**Create:** `frontend/.env`
```env
REACT_APP_API_URL=https://your-backend-url.onrender.com
```

**Update:** `frontend/src/pages/Home.js` and other files:
```javascript
// Replace
const response = await axios.get('http://localhost:5000/api/universities');

// With
const response = await axios.get(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/universities`);
```

---

## MongoDB Atlas Setup

1. Go to https://mongodb.com/cloud/atlas
2. Create free cluster
3. Database Access → Add user
4. Network Access → Add IP (0.0.0.0/0 for all)
5. Connect → Get connection string
6. Use in backend environment variables

---

## Testing Deployment

### Backend Test:
```
https://your-backend-url.onrender.com
```

### Frontend Test:
```
https://your-app.vercel.app
```

### Full Flow Test:
1. Open frontend URL
2. Browse universities
3. Fill application form
4. Check MongoDB for saved data

---

## Troubleshooting

### Backend Issues:
- Check environment variables are set
- Verify MongoDB connection string
- Check logs on Render/Railway dashboard

### Frontend Issues:
- Verify REACT_APP_API_URL is correct
- Check browser console for errors
- Enable CORS on backend

### CORS Error Fix:
In `backend/server.js`:
```javascript
app.use(cors({
  origin: ['https://your-frontend-url.vercel.app', 'http://localhost:3000'],
  credentials: true
}));
```

---

## Commands Summary

```bash
# Local Development
cd backend
npm install
npm start

cd ../frontend
npm install
npm start

# Git Commands
git add .
git commit -m "message"
git push origin main

# MongoDB Seed
cd backend
node seed.js
```

---

## Important Notes

1. Never commit `.env` file (already in .gitignore)
2. Use environment variables for sensitive data
3. MongoDB Atlas free tier: 512MB storage
4. Render free tier: 750 hours/month
5. Vercel free tier: Unlimited deployments

---

**Your MERN Stack App is Ready to Deploy! 🚀**
