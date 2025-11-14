const mongoose = require('mongoose');

const universitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  established: Number,
  rating: String,
  students: Number,
  placementRate: Number,
  description: String,
  courses: [{
    name: String,
    duration: String,
    feePerYear: String,
    totalFee: String
  }],
  stats: {
    highestPackage: String,
    averagePackage: String,
    placementRate: String,
    recruiters: Number
  },
  facilities: [String],
  fees: [{
    name: String,
    duration: String,
    feePerYear: String,
    totalFee: String
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('University', universitySchema);
