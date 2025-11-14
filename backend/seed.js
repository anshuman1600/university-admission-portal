const mongoose = require('mongoose');
const University = require('./models/University');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/university_portal', {
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
})
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('Error:', err));

mongoose.set('bufferTimeoutMS', 30000);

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

async function seedDB() {
  try {
    await University.deleteMany({});
    console.log('Old data deleted');
    
    await University.insertMany(universities);
    console.log('Universities added successfully!');
    
    process.exit(0);
  } catch (error) {
    console.log('Error:', error);
    process.exit(1);
  }
}

seedDB();
