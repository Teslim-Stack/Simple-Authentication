const express = require('express');
const {authMiddleware} = require('../middlewares/auth-middleware');

const router = express.Router();

router.get('/user', authMiddleware, (req, res) => {
    const {username, role} = req.userInfo;
    res.status(200).json({
        status: 'success',
        message: `Welcome to user's page.`,
        user: {
            username,
            role
        }
    })
})


module.exports = router