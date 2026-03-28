const bcrypt  = require('bcrypt')
const jwt = require('jsonwebtoken');
const User = require('../models/userSchema')


//  Register User
const register = async(req,res) => {
 try{
    const {name, email, password, role} = req.body;
    const existUser = await User.findOne({email})

    if(existUser){
        return res.status(400).json({message : 'User already existed'})
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({
        name,
        email,
        password : hashedPassword,
        role,
    })

    res.status(201).json({message : "user registerd successfully", success : true, user})
 }catch(error){
    res.status(500).json({message : "invalid registeration", success : false,  error})
 }
}


// Login User

const login = async(req,res) => {
    try{
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(404).json({message : "email and password are required"})
    }

    const loged = await User.findOne({email})
    if(!loged){
        return res.status(400).json({message : "email is not matched"})
    }

    const isMatch = await bcrypt.compare(password, loged.password)
    if(!isMatch){
        return res.status(400).json({message : "password is not matched"})
    }

    const token = jwt.sign({id : loged._id,  role: loged.role}, process.env.Jwt_Key, {expiresIn : "1d"})
     res.cookie("token", token, {
      httpOnly: true,
      secure: false, // dev
      sameSite: "lax",
    })
res.status(200).json({
  message: "login successful",
  success: true,
  user: {
    _id: loged._id,
    name: loged.name,
    email: loged.email,
    role: loged.role,
  },
});}catch(error){
    return res.status(500).json({message : "invalid credentials",success : false, error})
}
}

// AdminLogin

const adminLogin = async(req,res) => {
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({message : 'email and password are required'})
        }

        const admin = await User.findOne({email , role : "admin"})
        if(!admin){
            return res.status(400).json({message : "admin not found"})
        }

        const isMatch = await bcrypt.compare(password, admin.password)
        if(!isMatch){
            return res.status(400).json({message : 'password not matched'})
        }

        const token = jwt.sign({id : admin._id, role : admin.role}, process.env.Jwt_Key, {expiresIn : "1d"})

        res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        });
        
        return res.status(200).json({message : "admin login successful", token, success: true})
    }catch(error){
        return res.status(500).json({message : "invalid credentials", error})
    }
}

const logoutUser = async(req,res) => {
    try{
        res.clearCookie("token")
        return res.json({message : "user logged out successfully", success : true})
    }catch(error){
        console.log(error.message)
        return res.json({message : 'Internal server error', success : false})
    }
}

const adminDashboard = (req, res) => {

    return res.status(200).json({
        message: "Welcome admin",
        user: req.user
    });
};

// const isAuth = async(req,res) => {
//     try{
//         const {id} = req.user;
//         const user = await User.findById(id).select('-password')
//         res.status(200).json({message : 'Authenticate' , success : true, user})
//     }catch(error){
//         return resstatus(501).json({message : 'Internal Server error' , success : false})
//     }
// }

const isAuth = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
      });
    }

    const { id } = req.user;

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Authenticated",
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server error",
      success: false,
    });
  }
};

module.exports = {register, login, adminLogin,adminDashboard, isAuth, logoutUser};