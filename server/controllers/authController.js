const User = require('../models/user');
const OTP = require('../models/OTP');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {sendOTPEmail} = require('../utils/mail');

    const generateToken = (user) => {
        return jwt.sign({id: user._id, email: user.email, role: user.role}, process.env.JWT_SECRET, {expiresIn: '1h'});
    }

//  register user
exports.registerUser = async (req,res) => {
    try {
    const {name, email, password} = req.body;
    // check if user already exists
    let userExists = await User.findOne({email});
    if(userExists){
        return res.status(400).json({message: 'User already exists'});
    }
    // hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    
        // create new user
        const newUser = await User.create({name, email, password : hashedPassword, role: 'user', isVerified: false});
        // create OTP and send email
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        console.log(`OTP for ${email}: ${otp}`);
        await OTP.create({email, otp, action: 'account_verification'});
        await sendOTPEmail(email, otp, 'account_verification');
        res.status(201).json({
            message: 'User registered successfully. Please check your email for the OTP to verify your account.' ,
            email: newUser.email
        });
    
    } catch (error) {
    console.error('REGISTER ERROR:', error);
    res.status(500).json({ message: error.message });
}
};


// login user
exports.loginUser = async (req,res) => {
    try{
    const {email, password} = req.body;
    // check if user exists
   let user = await User.findOne({email});
   if(!user){
    return res.status(400).json({message: 'User does not exist'});
   }
   const isMatch = await bcrypt.compare(password, user.password);
   if(!isMatch){
    return res.status(400).json({message: 'Invalid credentials'});
   }
//    check if user is verified and role is user
   if(!user.isVerified && user.role === 'user'){
    // create OTP and send email
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // delete any existing OTPs for this email and action
    await OTP.deleteMany({email, action: 'account_verification'}); 

    // create new OTP and send email
    await OTP.create({email, otp, action: 'account_verification'});
    await sendOTPEmail(email, otp, 'account_verification');
    return res.status(400).json({
        error: 'Account not verified. Please check your email for the OTP to verify your account.'});
   }

//    show user details and token
   res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user),
    role: user.role
   });

}  catch (error) {
    res.status(500).json({message: error.message});
}
}
   
   
// verify OTP
exports.verifyOTP = async (req,res) => {
    try{
    const {email, otp} = req.body;
    const otpRecord = await OTP.findOne({email, otp, action: 'account_verification', createdAt: {$gt: new Date(Date.now() - 5 * 60 * 1000)}});
    if(!otpRecord){
        return res.status(400).json({message: 'Invalid OTP'});
    }
    // Mark user as verified
    const updatedUser = await User.findOneAndUpdate({email}, {isVerified: true}, {new: true});
    if (!updatedUser) {
    return res.status(404).json({message: 'User not found'});
    }
    // Delete the OTP record
    await OTP.deleteMany({email, otp, action: 'account_verification'});
    res.json({
        message: 'OTP verified successfully Now you can Log in',
        _id : updatedUser._id,
        name : updatedUser.name,
        email: updatedUser.email,
        token: generateToken(updatedUser),
        role: updatedUser.role

    });
} catch (error) {
    res.status(500).json({message: error.message});
}
}