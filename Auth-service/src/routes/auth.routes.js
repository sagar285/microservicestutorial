const express = require('express');
const router = express.Router();
const { registerUser, loginUser, profile, getUserById } = require('../controller/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/register', registerUser);     
router.post('/login', loginUser);
router.get('/profile', authMiddleware, profile);

// this route for service to service communication
router.get('/getUserById/:id', getUserById);

module.exports = router;