require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectToDB = require('./backend/database/db')
const router = require('./backend/routes/auth-route')
const userRouter = require('./backend/routes/user')
const adminRouter = require('./backend/routes/admin')




const app = express();


// Database connection
connectToDB()

// Express Middleware
app.use(express.json()); // for JSON requests
app.use(express.urlencoded({ extended: true })); // for HTML form submissions
app.use(cors()); // to enable CORS



// Routes
app.use('/api', router);
app.use('/api', userRouter);
app.use('/api', adminRouter)






app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT || 8000}`)
})