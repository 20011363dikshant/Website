const Lead = require('../models/Lead');
const sendEmail = require('../utils/email');

exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ status: 'success', data: { lead } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.createPublicLead = async (req, res) => {
  try {
    console.log('Received public lead request:', req.body);
    const lead = await Lead.create(req.body);
    console.log('Lead created successfully:', lead._id);

    // Send email notification to Admin
    try {
      const emailMessage = `
        New Admission Guidance Request!
        
        Name: ${lead.name}
        Email: ${lead.email}
        Phone: ${lead.phone}
        Course Interest: ${lead.courseInterest}
        Budget Range: ${lead.budgetRange}
        Preferred Mode: ${lead.preferredMode}
        Source: ${lead.source || 'Landing Page'}
        
        Date: ${new Date().toLocaleString()}
      `;

      console.log('Sending notification email to:', process.env.ADMIN_EMAIL || 'admin@example.com');
      await sendEmail({
        email: process.env.ADMIN_EMAIL || 'admin@example.com',
        subject: 'New Admission Guidance Request',
        message: emailMessage,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #4f46e5;">New Admission Guidance Request!</h2>
            <p>You have received a new lead from the landing page.</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
              <tr style="background-color: #f9fafb;">
                <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Name</td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${lead.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Email</td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${lead.email}</td>
              </tr>
              <tr style="background-color: #f9fafb;">
                <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Phone</td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${lead.phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Course</td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${lead.courseInterest}</td>
              </tr>
              <tr style="background-color: #f9fafb;">
                <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Budget</td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${lead.budgetRange}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Mode</td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${lead.preferredMode}</td>
              </tr>
            </table>
            <p style="margin-top: 20px; font-size: 12px; color: #6b7280;">This lead was captured on ${new Date().toLocaleString()}</p>
          </div>
        `
      });
      console.log('Notification email sent successfully');
    } catch (emailErr) {
      console.error('Email sending failed:', emailErr);
      // We don't fail the request if email fails, as the lead is already saved
    }

    res.status(201).json({ status: 'success', data: { lead } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.getAllLeads = async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { assignedCounsellor: req.user._id };
    const leads = await Lead.find(filter).populate('assignedCounsellor', 'name email');
    res.status(200).json({ status: 'success', results: leads.length, data: { leads } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedCounsellor', 'name email');
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.status(200).json({ status: 'success', data: { lead } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.status(200).json({ status: 'success', data: { lead } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};
