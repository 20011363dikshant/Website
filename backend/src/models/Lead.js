const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  email: {
    type: String,
  },
  education: {
    qualification: String,
    college: String,
    passingYear: Number,
  },
  courseInterest: {
    type: String,
    required: true,
  },
  source: {
    type: String,
    default: 'Direct',
  },
  assignedCounsellor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  status: {
    type: String,
    enum: [
      'New',
      'Not Answered',
      'Connected',
      'Counselling Done',
      'Demo Scheduled',
      'Demo Attended',
      'Interested',
      'Not Interested',
      'Enrolled',
      'Lost'
    ],
    default: 'New',
  },
  leadScore: {
    type: Number,
    default: 0,
  },
  budget: Number,
  budgetRange: String,
  preferredMode: {
    type: String,
    enum: ['Online', 'Offline', 'Both'],
    default: 'Online'
  },
  parentInvolvement: {
    type: String,
    enum: ['High', 'Medium', 'Low', 'None'],
  },
  notes: [String],
  followUpDate: Date,
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
