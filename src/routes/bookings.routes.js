const router = require('express').Router();
const ctrl = require('../controllers/bookings.controller');

router.get('/', ctrl.list);
router.get('/:id', ctrl.getOne);
router.post('/', ctrl.create);
router.put('/:id/status', ctrl.updateStatus);
router.patch('/:id/cancel', ctrl.cancel);

module.exports = router;
