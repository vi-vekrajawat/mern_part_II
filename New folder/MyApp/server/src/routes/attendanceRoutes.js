const express = require('express');
const { auth } = require('../middleware/auth');
const ctrl = require('../controllers/attendanceController');

const router = express.Router();

router.post('/checkin', auth, ctrl.postCheckIn);
router.patch('/checkout/:id', auth, ctrl.patchCheckOut);
router.get('/user/:id', auth, ctrl.getUserRecords);
router.delete('/:id', auth, ctrl.deleteRecord);

module.exports = router;

