const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true,
    length: 10
  },
  state: {
    type: String,
    required: true
  },
  course: {
    type: String,
    required: true
  },
  intake: {
    type: String,
    required: true
  },
  university: {
    type: String,
    required: true
  },
  consent: {
    type: Boolean,
    default: true
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'accepted', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Application', applicationSchema);
