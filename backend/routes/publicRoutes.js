const express = require('express');
const { getCityInfo } = require('../controllers/publicDataController');

const router = express.Router();

router.get('/city-info', getCityInfo);

module.exports = router;
