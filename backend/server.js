const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

let isMongoConnected = false;

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/university_portal', {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 5000,
})
  .then(() => {
    console.log('MongoDB Connected');
    isMongoConnected = true;
  })
  .catch((err) => {
    console.log('MongoDB Error - Using in-memory data:', err.message);
    isMongoConnected = false;
  });

const Application = require('./models/Application');
const University = require('./models/University');

const dummyUniversities = [
  {
    _id: '673591d8c9b0e1a2b3c4d5e6',
    name: 'Manipal University',
    slug: 'manipal',
    established: 1953,
    rating: 'A++',
    students: 30000,
    placementRate: 95,
    description: 'Premier institution offering world-class education',
    courses: [
      { name: 'B.Tech - Computer Science', duration: '4 Years', feePerYear: 'Rs 4,50,000', totalFee: 'Rs 18,00,000' },
      { name: 'MBBS', duration: '5.5 Years', feePerYear: 'Rs 8,00,000', totalFee: 'Rs 44,00,000' },
      { name: 'MBA', duration: '2 Years', feePerYear: 'Rs 6,00,000', totalFee: 'Rs 12,00,000' }
    ],
    stats: {
      highestPackage: 'Rs 45 LPA',
      averagePackage: 'Rs 8.5 LPA',
      placementRate: '95%',
      recruiters: 500
    },
    facilities: ['Library', 'Research Labs', 'Sports Complex', 'Hostel', 'Cafeteria'],
    fees: [
      { name: 'B.Tech - Computer Science', duration: '4 Years', feePerYear: 'Rs 4,50,000', totalFee: 'Rs 18,00,000' },
      { name: 'B.Tech - Mechanical', duration: '4 Years', feePerYear: 'Rs 4,00,000', totalFee: 'Rs 16,00,000' },
      { name: 'MBBS', duration: '5.5 Years', feePerYear: 'Rs 8,00,000', totalFee: 'Rs 44,00,000' },
      { name: 'MBA', duration: '2 Years', feePerYear: 'Rs 6,00,000', totalFee: 'Rs 12,00,000' }
    ]
  },
  {
    _id: '673591d8c9b0e1a2b3c4d5e7',
    name: 'Amity University',
    slug: 'amity',
    established: 2005,
    rating: 'A+',
    students: 50000,
    placementRate: 92,
    description: 'Leading research and innovation university',
    courses: [
      { name: 'B.Tech - AI & ML', duration: '4 Years', feePerYear: 'Rs 4,00,000', totalFee: 'Rs 16,00,000' },
      { name: 'B.A. LLB', duration: '5 Years', feePerYear: 'Rs 3,50,000', totalFee: 'Rs 17,50,000' },
      { name: 'MBA', duration: '2 Years', feePerYear: 'Rs 7,00,000', totalFee: 'Rs 14,00,000' }
    ],
    stats: {
      highestPackage: 'Rs 50 LPA',
      averagePackage: 'Rs 7.5 LPA',
      placementRate: '92%',
      recruiters: 700
    },
    facilities: ['Digital Library', 'Innovation Labs', 'Fitness Center', 'Smart Hostels'],
    fees: [
      { name: 'B.Tech - AI & ML', duration: '4 Years', feePerYear: 'Rs 4,00,000', totalFee: 'Rs 16,00,000' },
      { name: 'B.Tech - Data Science', duration: '4 Years', feePerYear: 'Rs 4,00,000', totalFee: 'Rs 16,00,000' },
      { name: 'B.A. LLB', duration: '5 Years', feePerYear: 'Rs 3,50,000', totalFee: 'Rs 17,50,000' },
      { name: 'MBA', duration: '2 Years', feePerYear: 'Rs 7,00,000', totalFee: 'Rs 14,00,000' }
    ]
  }
];

let inMemoryApplications = [];

app.get('/', (req, res) => {
  res.json({ message: 'University Portal Backend is Running!' });
});

app.get('/api/universities', async (req, res) => {
  try {
    if (isMongoConnected) {
      const universities = await University.find();
      res.json({ success: true, data: universities });
    } else {
      res.json({ success: true, data: dummyUniversities });
    }
  } catch (error) {
    res.json({ success: true, data: dummyUniversities });
  }
});

app.get('/api/universities/:id', async (req, res) => {
  try {
    if (isMongoConnected) {
      const university = await University.findById(req.params.id);
      if (!university) {
        return res.status(404).json({ success: false, message: 'University not found' });
      }
      res.json({ success: true, data: university });
    } else {
      const university = dummyUniversities.find(u => u._id === req.params.id);
      if (!university) {
        return res.status(404).json({ success: false, message: 'University not found' });
      }
      res.json({ success: true, data: university });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/applications', async (req, res) => {
  try {
    const { fullName, email, phone, state, course, intake, university, consent } = req.body;
    
    if (!fullName || !email || !phone || !state || !course || !intake || !university) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    
    if (phone.length !== 10) {
      return res.status(400).json({ success: false, message: 'Phone number must be 10 digits' });
    }
    
    if (isMongoConnected) {
      const application = new Application({
        fullName,
        email,
        phone,
        state,
        course,
        intake,
        university,
        consent
      });
      await application.save();
      res.status(201).json({ 
        success: true, 
        message: 'Application submitted successfully!',
        data: application 
      });
    } else {
      const application = {
        _id: Date.now().toString(),
        fullName,
        email,
        phone,
        state,
        course,
        intake,
        university,
        consent,
        status: 'pending',
        createdAt: new Date()
      };
      inMemoryApplications.push(application);
      res.status(201).json({ 
        success: true, 
        message: 'Application submitted successfully!',
        data: application 
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/applications', async (req, res) => {
  try {
    if (isMongoConnected) {
      const applications = await Application.find().sort({ createdAt: -1 });
      res.json({ success: true, data: applications });
    } else {
      res.json({ success: true, data: inMemoryApplications });
    }
  } catch (error) {
    res.json({ success: true, data: inMemoryApplications });
  }
});

app.get('/api/fees/:university', async (req, res) => {
  try {
    const universityName = req.params.university;
    
    if (isMongoConnected) {
      const university = await University.findOne({ 
        slug: universityName.toLowerCase() 
      });
      if (!university) {
        return res.status(404).json({ success: false, message: 'University not found' });
      }
      res.json({ success: true, data: university.fees });
    } else {
      const university = dummyUniversities.find(u => u.slug === universityName.toLowerCase());
      if (!university) {
        return res.status(404).json({ success: false, message: 'University not found' });
      }
      res.json({ success: true, data: university.fees });
    }
  } catch (error) {
    const university = dummyUniversities.find(u => u.slug === req.params.university.toLowerCase());
    if (university) {
      res.json({ success: true, data: university.fees });
    } else {
      res.status(500).json({ success: false, message: error.message });
    }
  }
});

app.get('/api/seed', async (req, res) => {
  try {
    if (!isMongoConnected) {
      return res.status(500).json({ success: false, message: 'Database not connected' });
    }

    const universities = [
      {
        name: 'Manipal University',
        slug: 'manipal',
        established: 1953,
        rating: 'A++',
        students: 30000,
        placementRate: 95,
        description: 'Premier institution offering world-class education',
        courses: [
          { name: 'B.Tech - Computer Science', duration: '4 Years', feePerYear: '₹4,50,000', totalFee: '₹18,00,000' },
          { name: 'MBBS', duration: '5.5 Years', feePerYear: '₹8,00,000', totalFee: '₹44,00,000' },
          { name: 'MBA', duration: '2 Years', feePerYear: '₹6,00,000', totalFee: '₹12,00,000' }
        ],
        stats: {
          highestPackage: '₹45 LPA',
          averagePackage: '₹8.5 LPA',
          placementRate: '95%',
          recruiters: 500
        },
        facilities: ['Library', 'Research Labs', 'Sports Complex', 'Hostel', 'Cafeteria'],
        fees: [
          { name: 'B.Tech - Computer Science', duration: '4 Years', feePerYear: '₹4,50,000', totalFee: '₹18,00,000' },
          { name: 'B.Tech - Mechanical', duration: '4 Years', feePerYear: '₹4,00,000', totalFee: '₹16,00,000' },
          { name: 'MBBS', duration: '5.5 Years', feePerYear: '₹8,00,000', totalFee: '₹44,00,000' },
          { name: 'MBA', duration: '2 Years', feePerYear: '₹6,00,000', totalFee: '₹12,00,000' }
        ]
      },
      {
        name: 'Amity University',
        slug: 'amity',
        established: 2005,
        rating: 'A+',
        students: 50000,
        placementRate: 92,
        description: 'Leading research and innovation university',
        courses: [
          { name: 'B.Tech - AI & ML', duration: '4 Years', feePerYear: '₹4,00,000', totalFee: '₹16,00,000' },
          { name: 'B.A. LLB', duration: '5 Years', feePerYear: '₹3,50,000', totalFee: '₹17,50,000' },
          { name: 'MBA', duration: '2 Years', feePerYear: '₹7,00,000', totalFee: '₹14,00,000' }
        ],
        stats: {
          highestPackage: '₹50 LPA',
          averagePackage: '₹7.5 LPA',
          placementRate: '92%',
          recruiters: 700
        },
        facilities: ['Digital Library', 'Innovation Labs', 'Fitness Center', 'Smart Hostels'],
        fees: [
          { name: 'B.Tech - AI & ML', duration: '4 Years', feePerYear: '₹4,00,000', totalFee: '₹16,00,000' },
          { name: 'B.Tech - Data Science', duration: '4 Years', feePerYear: '₹4,00,000', totalFee: '₹16,00,000' },
          { name: 'B.A. LLB', duration: '5 Years', feePerYear: '₹3,50,000', totalFee: '₹17,50,000' },
          { name: 'MBA', duration: '2 Years', feePerYear: '₹7,00,000', totalFee: '₹14,00,000' }
        ]
      }
    ];

    await University.deleteMany({});
    await University.insertMany(universities);
    
    res.json({ 
      success: true, 
      message: 'Database seeded successfully! Universities added: Manipal & Amity'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});
