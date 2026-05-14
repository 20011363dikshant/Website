const express = require('express');
const leadController = require('../controllers/leadController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/public', leadController.createPublicLead);

router
  .route('/')
  .get(protect, leadController.getAllLeads)
  .post(protect, restrictTo('admin'), leadController.createLead);

router
  .route('/:id')
  .get(protect, leadController.getLead)
  .patch(protect, leadController.updateLead)
  .delete(protect, restrictTo('admin'), leadController.deleteLead);

module.exports = router;
