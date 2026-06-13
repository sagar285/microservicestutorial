const User = require('../models/user.models');
const jwt = require('jsonwebtoken')

const { publishUserRegistered } = require('../rabbitmq/publisher');

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try{
        const user = await User.create({ name, email, password });
        publishUserRegistered({ name,email,userId:user._id });
        res.status(201).json({ user });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try{
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
       const passworcheck = user.password === password;
       if (!passworcheck) {
        return res.status(401).json({ message: "Invalid credentials" });
       }

       const token = jwt.sign({
        id:user._id,
        email:user.email,
        role:user.role
       }, process.env.JWT_SECRET, { expiresIn: '1d' });

    

     return res.status(200).json({ message: "User logged in successfully",user:user,token:token });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};

const profile =async(req,res) =>{
    try{

    const user = await User.findById(req.user.id).select('-password');
    if(!user){
        return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ message: "Profile fetched successfully",user:user });
    }catch(error){
        res.status(500).json({ message: error.message });
}
}


// this function for service to service communication
const getUserById = async (req, res) => {
    try{
        const user = await User.findById(req.params.id);
        if(!user){
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ user });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

module.exports = { registerUser, loginUser, profile,getUserById };