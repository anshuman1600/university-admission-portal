# University Admission Portal - MERN Stack# 🎓 University Admission Portal - MERN Stack# 🎓 University Admission Portal



Simple aur clean MERN application! Sirf 2 folders: frontend aur backend



---Simple aur clean MERN application! **Sirf 2 folders: frontend aur backend** 😊A comprehensive web application for university admissions featuring two landing pages for Manipal University and Amity University, with integrated lead forms, API endpoints, and responsive design.



## Project Structure



```---## ✨ Features

University Admission Portal/

│

├── backend/                    # Node.js + Express + MongoDB

│   ├── models/                # Database schemas## 📂 Project Structure### Landing Pages

│   ├── server.js              # Main server

│   ├── seed.js                # Database seeding- **Two Single-Page Applications** for Manipal University and Amity University

│   └── package.json

│```- **Comprehensive Information Sections:**

└── frontend/                  # React Application

    ├── src/University Admission Portal/  - University Overview

    │   ├── pages/            # Home & University pages

    │   ├── components/       # Form & Modal components│  - Popular Courses

    │   ├── App.js

    │   └── index.js├── backend/                    # Node.js + Express + MongoDB  - Placement Highlights

    └── package.json

```│   ├── models/                # Database schemas  - World-Class Facilities



---│   ├── server.js              # Main server  - Application Forms



## Quick Start│   ├── seed.js                # Database seeding



### 1. Backend Setup│   └── package.json### Lead Form

```bash

cd backend│- **Form Fields:**

npm install

node seed.js        # Database me data add karo└── frontend/                  # React Application  - Full Name

npm start           # Server start (port 5000)

```    ├── src/  - Email



### 2. Frontend Setup (New Terminal)    │   ├── pages/            # Home & University pages  - Phone Number (10-digit validation)

```bash

cd frontend    │   ├── components/       # Form & Modal components  - State (Dropdown)

npm install

npm start           # React app start (port 3000)    │   ├── App.js  - Course Interested

```

    │   └── index.js  - Intake Year

### 3. Open Browser

```    └── package.json  - Consent Checkbox

http://localhost:3000

``````



---- **Features:**



## Configuration---  - Client-side validation



### Backend `.env` File  - Pipedream API integration

```env

MONGODB_URI=mongodb://localhost:27017/university_portal## 🚀 Quick Start  - AJAX submission (no page refresh)

PORT=5000

```  - Success/Error messages



**MongoDB Atlas ke liye:**### 1️⃣ Backend Setup  - Form reset on success

```env

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/university_portal```bash

```

cd backend### Interactive Elements

---

npm install- **Fee Modal:** Click "Check Course-wise Fees" to view dynamic fee structure

## API Endpoints

node seed.js        # Database me data add karo- **Download Brochure:** Download university brochure

**Base URL:** `http://localhost:5000`

npm start           # Server start (port 5000)- **Apply Now:** Smooth scroll to application form

| Method | Endpoint | Description |

|--------|----------|-------------|```- **Responsive Navigation:** Sticky navigation bar

| GET | `/api/universities` | All universities |

| GET | `/api/universities/:id` | Single university |

| POST | `/api/applications` | Submit application |

| GET | `/api/applications` | All applications |### 2️⃣ Frontend Setup (New Terminal)### API Endpoints

| GET | `/api/fees/:university` | Fee structure |

```bashThe project includes several JSON API files:

---

cd frontend

## Testing

npm install1. **Simple JSON:**

1. **Backend Test:** http://localhost:5000

2. **Frontend Test:** http://localhost:3000npm start           # React app start (port 3000)   - `/api/universities.json` - List of universities

3. **Form Submit:** Fill and submit application form

4. **Check Database:** MongoDB Compass me `applications` collection```   - `/api/courses.json` - Course categories



---



## Tech Stack### 3️⃣ Open Browser2. **Nested JSON:**



### Backend```   - `/api/manipal-details.json` - Detailed Manipal University data

- Node.js + Express

- MongoDB + Mongoosehttp://localhost:3000   - `/api/amity-details.json` - Detailed Amity University data

- CORS enabled

```

### Frontend

- React 18## 📁 Project Structure

- React Router

- Axios---



---```



## Features## ⚙️ ConfigurationUniversity Admission Portal/



- University listing page  ├── index.html              # Homepage with university cards

- University detail pages  

- Application form with validation  ### Backend `.env` File├── manipal.html            # Manipal University landing page

- Fee structure modal  

- MongoDB database integration  ```env├── amity.html             # Amity University landing page

- REST API  

- Responsive design  MONGODB_URI=mongodb://localhost:27017/university_portal├── css/



---PORT=5000│   └── styles.css         # All styles and responsive design



## Troubleshooting```├── js/



**MongoDB Error?**│   └── script.js          # JavaScript functionality

- Check MongoDB is running

- Verify `.env` file**MongoDB Atlas ke liye:**└── api/



**Port Error?**```env    ├── universities.json   # Simple JSON - Universities list

- Backend: Change PORT in `.env`

- Frontend: Kill process on port 3000MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/university_portal    ├── courses.json        # Simple JSON - Courses



**Dependencies Error?**```    ├── manipal-details.json  # Nested JSON - Manipal details

```bash

rm -rf node_modules    └── amity-details.json    # Nested JSON - Amity details

npm install

```---```



---



## Quick Commands## 📡 API Endpoints## 🚀 Deployment Guide



```bash

# Backend

npm start          # Start server**Base URL:** `http://localhost:5000`### Option 1: Netlify (Recommended)

npm run dev        # Dev mode with nodemon

node seed.js       # Seed database



# Frontend| Method | Endpoint | Description |1. **Sign up at [Netlify](https://www.netlify.com/)**

npm start          # Start React app

npm run build      # Production build|--------|----------|-------------|

```

| GET | `/api/universities` | All universities |2. **Deploy via Drag & Drop:**

---

| GET | `/api/universities/:id` | Single university |   - Go to [Netlify Drop](https://app.netlify.com/drop)

Bas itna hi! Simple aur clean!

| POST | `/api/applications` | Submit application |   - Drag the entire project folder

| GET | `/api/applications` | All applications |   - Your site will be live with SSL in seconds!

| GET | `/api/fees/:university` | Fee structure |

3. **Deploy via Git:**

---   ```bash

   # Initialize git repository

## 🧪 Testing   git init

   git add .

1. **Backend Test:** http://localhost:5000   git commit -m "Initial commit"

2. **Frontend Test:** http://localhost:3000   

3. **Form Submit:** Fill and submit application form   # Push to GitHub

4. **Check Database:** MongoDB Compass me `applications` collection   git remote add origin YOUR_GITHUB_REPO_URL

   git push -u origin main

---   ```

   - Connect your GitHub repository to Netlify

## 🛠️ Tech Stack   - Netlify will auto-deploy on every push



### Backend4. **Configure Custom Domain (Optional):**

- Node.js + Express   - Go to Site Settings > Domain Management

- MongoDB + Mongoose   - Add your custom domain

- CORS enabled   - SSL is automatically provisioned



### Frontend### Option 2: Vercel

- React 18

- React Router1. **Sign up at [Vercel](https://vercel.com/)**

- Axios

2. **Deploy:**

---   ```bash

   # Install Vercel CLI

## ✅ Features   npm install -g vercel

   

✅ University listing page     # Deploy

✅ University detail pages     cd "University Admission Portal"

✅ Application form with validation     vercel

✅ Fee structure modal     ```

✅ MongoDB database integration  

✅ REST API  3. **Follow the prompts** - Your site will be live with SSL!

✅ Responsive design  

### Option 3: GitHub Pages

---

1. **Create a GitHub repository**

## 🐛 Troubleshooting

2. **Push your code:**

**MongoDB Error?**   ```bash

- Check MongoDB is running   git init

- Verify `.env` file   git add .

   git commit -m "Initial commit"

**Port Error?**   git branch -M main

- Backend: Change PORT in `.env`   git remote add origin YOUR_GITHUB_REPO_URL

- Frontend: Kill process on port 3000   git push -u origin main

   ```

**Dependencies Error?**

```bash3. **Enable GitHub Pages:**

rm -rf node_modules   - Go to repository Settings > Pages

npm install   - Select "main" branch

```   - Save

   - Your site will be live at: `https://yourusername.github.io/repo-name/`

---

### Option 4: Cloudflare Pages

## 📞 Quick Commands

1. **Sign up at [Cloudflare Pages](https://pages.cloudflare.com/)**

```bash

# Backend2. **Connect your Git repository**

npm start          # Start server

npm run dev        # Dev mode with nodemon3. **Configure build settings:**

node seed.js       # Seed database   - Build command: (leave empty)

   - Build output directory: `/`

# Frontend

npm start          # Start React app4. **Deploy** - Automatic SSL included!

npm run build      # Production build

```## 🔧 Setup Instructions



---### 1. Configure Pipedream Endpoint



**Bas itna hi! Simple aur clean! 🚀**1. **Create a Pipedream account** at [pipedream.com](https://pipedream.com/)



**Questions? Just ask! 😊**2. **Create a new HTTP/Webhook source:**

   - Go to Sources > New Source
   - Select "HTTP / Webhook"
   - Copy your endpoint URL

3. **Create a workflow:**
   - Click on the source to create a workflow
   - Add steps to process the form data:
     - Email notification
     - Save to Google Sheets
     - Send to CRM
     - etc.

4. **Update the JavaScript file:**
   - Open `js/script.js`
   - Replace the Pipedream endpoint:
   ```javascript
   const CONFIG = {
       PIPEDREAM_ENDPOINT: 'YOUR_PIPEDREAM_URL_HERE',
       API_BASE_URL: './api'
   };
   ```

### 2. Test Locally

1. **Using Python:**
   ```bash
   cd "University Admission Portal"
   python -m http.server 8000
   ```
   Visit: `http://localhost:8000`

2. **Using Node.js (http-server):**
   ```bash
   npx http-server -p 8000
   ```
   Visit: `http://localhost:8000`

3. **Using VS Code Live Server:**
   - Install "Live Server" extension
   - Right-click on `index.html`
   - Select "Open with Live Server"

## 📱 Responsive Design

The portal is fully responsive and tested on:
- ✅ Desktop (1920px+)
- ✅ Laptop (1024px - 1920px)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 768px)

### Breakpoints:
- Mobile: `max-width: 768px`
- Tablet: `768px - 1024px`
- Desktop: `1024px+`

## 🎨 Customization

### Change Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-color: #2563eb;     /* Main blue */
    --secondary-color: #7c3aed;   /* Purple */
    --accent-color: #f59e0b;      /* Orange */
    --success-color: #10b981;     /* Green */
    --error-color: #ef4444;       /* Red */
}
```

### Add More Universities
1. Create a new HTML file (e.g., `university-name.html`)
2. Copy content from `manipal.html` or `amity.html`
3. Update content, colors, and images
4. Add to homepage (`index.html`)

### Modify Form Fields
Edit the form in landing page HTML files and update validation in `js/script.js`

## 🔒 SSL Certificate

All recommended hosting platforms (Netlify, Vercel, GitHub Pages, Cloudflare) provide **free automatic SSL certificates** via Let's Encrypt.

Your site will be accessible via `https://` with:
- ✅ Encrypted connection
- ✅ Browser trust
- ✅ SEO benefits

## 📊 API Documentation

### Simple JSON APIs

**GET /api/universities.json**
```json
{
    "status": "success",
    "data": {
        "universities": [...]
    }
}
```

**GET /api/courses.json**
```json
{
    "status": "success",
    "data": {
        "categories": [...]
    }
}
```

### Nested JSON APIs

**GET /api/manipal-details.json**
```json
{
    "status": "success",
    "data": {
        "university": {
            "id": 1,
            "name": "Manipal University",
            "departments": [...],
            "placements": {...},
            "facilities": [...]
        }
    }
}
```

## 🧪 Testing Checklist

- [ ] All links work correctly
- [ ] Form validation works
- [ ] Form submits to Pipedream
- [ ] Success/Error messages display
- [ ] Fee modal opens and displays data
- [ ] Brochure downloads
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] Navigation works on all devices
- [ ] SSL certificate active
- [ ] All pages load quickly

## 🎯 Features Implemented

✅ Two university landing pages (Manipal & Amity)
✅ Complete university information sections
✅ Interactive CTAs (Check Fees, Download Brochure, Apply Now)
✅ Lead form with validation
✅ Pipedream API integration
✅ AJAX form submission (no page refresh)
✅ Success/Error messages
✅ Modal for fee structure
✅ Responsive design (mobile + desktop)
✅ Simple JSON APIs
✅ Nested JSON APIs
✅ Free hosting with SSL
✅ Clean, modern UI
✅ Smooth animations
✅ SEO-friendly structure

## 📝 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🤝 Support

For issues or questions:
1. Check browser console for errors
2. Verify Pipedream endpoint is configured
3. Test on different devices
4. Check network tab for API calls

## 📄 License

This project is open source and available for educational purposes.

---

**Built with ❤️ for seamless university admissions**

🌟 Don't forget to test the live deployment and configure your Pipedream endpoint!
