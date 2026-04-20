const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/cvController');

router.get('/', ctrl.showForm);
router.post('/submit', ctrl.submitForm);

module.exports = router;