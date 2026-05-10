const express = require('express');
const callController = require('../controllers/callController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/', callController.logCall);
router.get('/lead/:leadId', callController.getLeadCalls);

module.exports = router;
