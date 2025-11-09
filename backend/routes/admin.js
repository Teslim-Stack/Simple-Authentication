const express = require('express');
const {authMiddleware, adminMiddleware} = require('../middlewares/auth-middleware')

const router = express.Router();

router.get('/admin', authMiddleware, adminMiddleware, (req, res) => {
    const {username, role} = req.userInfo;
    res.status(200).json({
        status: 'success',
        message: `Welcome to admin's page.`,
        admin: {
            username,
            role
        }
    })
})

module.exports = router