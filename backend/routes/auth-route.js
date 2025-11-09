const express = require('express');
const {registerUser, loginUser, updatePassword, getAllUsers} = require('../controllers/auth-controller')

const router = express.Router();

// Register Route

router.post('/register', registerUser)

// Login Route

router.post('/login', loginUser)

// Update Route

router.put('/update-password', updatePassword)

// Get all Users Route

router.get('/users', getAllUsers)

module.exports = router