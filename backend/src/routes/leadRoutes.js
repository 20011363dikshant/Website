const express = require('express');
const leadController = require('../controllers/leadController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(leadController.getAllLeads)
  .post(restrictTo('admin'), leadController.createLead);

router
  .route('/:id')
  .get(leadController.getLead)
  .patch(leadController.updateLead)
  .delete(restrictTo('admin'), leadController.deleteLead);

module.exports = router;
