const express = require('express');
const { registerUser, loginUser, getProfile, getUsers, resetPassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/reset-password', resetPassword);
router.get('/profile', protect, getProfile);
router.get('/users', protect, getUsers);

module.exports = router;
