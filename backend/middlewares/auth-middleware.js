const jwt = require('jsonwebtoken');


const authMiddleware = (req, res, next) => {
    try{
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];
        if(!token){
            return res.status(401).json({
                status: 'failed',
                message: 'Access denied, token missing!'
            })
        }
        const decodedUser = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.userInfo = decodedUser;
        next();
    }catch(err){
        console.log(err)
        res.status(501).json({
            status: 'failed',
            message: 'Invalid Token'
        })
    }
}

const adminMiddleware = (req, res, next) => {
    const {role} = req.userInfo;

    if(role === 'user'){
        return res.status(403).json({
            status: 'failed',
            message: 'Users forbidden to access this page, admin right only.'
        })
    }

    next()
}


module.exports = {
    authMiddleware,
    adminMiddleware
}