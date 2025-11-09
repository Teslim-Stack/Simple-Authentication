const User = require('../models/user')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')



// User registration Logic

const registerUser = async(req, res) => {
  try{
    const {username, email, password, role} = req.body;
    const userExist = await User.findOne({$or: [{username}, {email}]})

    if(userExist){
      return res.status(400).json({
        status: 'failed',
        message: 'User already exist! Try with a new username or email.'
      })
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role
    })

    res.status(200).json({
      status: 'success',
      message: 'User registered successfully!',
      user
    })
  }catch(err){
    console.error('Error:', err)
    res.send(404).json({
      status: 'failed',
      message: 'Something went wrong, please try again...'
    })
  }

}

// User login logic

const loginUser = async(req, res) => {
  try{
    const {email, password} = req.body || {};
    const user = await User.findOne({email});

    if(!user){
      return res.status(404).json({
        status: 'failed',
        message: 'Invalid Credentials!'
      })
    }

    const confirmPassword = await bcrypt.compare(password, user.password);

    
    if(!confirmPassword){
      return res.status(400).json({
        status: 'failed',
        message: 'Invalid Password, please enter correct password.'
      })
    }

    const accessToken = jwt.sign(
      {
        userId: user._id,
        username: user.username,
        role: user.role
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: '30m'}
    )

    res.status(200).json({
      status: 'success',
      message: `Welcome back ${user.username}, how are you today?`,
      accessToken
    })  

  }catch(err){
    console.error('Error: ', err)
    res.status(500).json({
      status: 'failed',
      message: 'Something went wrong, please try again...'
    })
  }
}

// Password update logic 

const updatePassword = async(req, res) => {
  try{
    const {email, password} = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = await User.findOneAndUpdate({email}, {$set: {password: hashedPassword}}, {new: true});
    if(!user){
      return res.status(404).json({
        status: 'failed',
        message: 'User not found!'
      })
    }

    res.status(200).json({
      status: 'success',
      message: 'Password updated successfully!',
    })



  }catch(err){
    console.log(err);
    res.status(500).json({
      status: 'failed',
      message: 'Something went wrong, please try again...'
    })
  }
}

//Get all users logic

const getAllUsers = async(req, res) => {
  try{
    const users = await User.find();

    if(!users){
      return res.status(404).json({
        status: 'failed',
        message: 'No users found!'
      })    
    }

    res.json({
      status: 'success',
      users
    })

  }catch(err){
    console.log(err);
    res.status(500).json({
      status: 'failed',
      message: 'Something went wrong, please try again...'
    })
  }
}

module.exports = {
  registerUser,
  loginUser,
  updatePassword,
  getAllUsers
}