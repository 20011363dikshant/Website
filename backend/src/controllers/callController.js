const Call = require('../models/Call');
const Lead = require('../models/Lead');

exports.logCall = async (req, res) => {
  try {
    const { leadId, status, duration, notes, followUpDate } = req.body;
    
    const call = await Call.create({
      leadId,
      counsellorId: req.user._id,
      status,
      duration,
      notes,
      followUpDate,
    });
    
    // Auto-update lead status if needed
    // Example: If call status is Connected, lead status could become 'Connected'
    const leadUpdate = { followUpDate };
    if (status === 'Connected') {
      leadUpdate.status = 'Connected';
    } else if (status === 'Not Answered') {
      leadUpdate.status = 'Not Answered';
    }
    
    await Lead.findByIdAndUpdate(leadId, leadUpdate);
    
    res.status(201).json({ status: 'success', data: { call } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.getLeadCalls = async (req, res) => {
  try {
    const calls = await Call.find({ leadId: req.params.leadId }).sort('-createdAt');
    res.status(200).json({ status: 'success', results: calls.length, data: { calls } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};
