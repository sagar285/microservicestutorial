const express = require('express');

const {
  createProfile,
  getProfile,
} = require('../controllers/user.controller');

const router = express.Router();

router.post('/profile', createProfile);

router.get('/profile', getProfile);

module.exports = router;