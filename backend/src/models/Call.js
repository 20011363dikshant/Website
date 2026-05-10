const mongoose = require('mongoose');

const callSchema = new mongoose.Schema({
  leadId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: true,
  },
  counsellorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: [
      'Ringing',
      'Connected',
      'Not Answered',
      'Busy',
      'Switched Off',
      'Wrong Number'
    ],
    required: true,
  },
  duration: {
    type: Number, // in seconds
    default: 0,
  },
  notes: String,
  followUpDate: Date,
}, { timestamps: true });

module.exports = mongoose.model('Call', callSchema);
