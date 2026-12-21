const express=require('express');
const User=require('../models/User');
const router=express.Router();
router.post('/register',async(req,res) => {
    try{
        const{name, email, password} = req.body;
        if(!name || !email || !password) {
            return res.status(400).json({message: 'All fields are required.'});
        }
        if(password.length < 6) {
            return res.status(400).json({message: 'Password must be at least 6 characters.'});
        }
        const existing=await User.findOne({email: email.toLowerCase()});
        if(existing){
            return res.status(409).json({message: 'Email is already registered.'});
        }
        const user=await User.create({name, email, password });
        req.session.userId=user._id.toString();
        res.status(201).json({user: user.toSafeJSON()});   
    }
    catch(err){
        res.status(500).json({message: 'Server error during registration.'});
    }
});
router.post('/login', async (req,res) => {
    try{
        const {email, password}=req.body;
        if(!email || !password) {
            return res.status(400).json({message: 'Email and password are required.'});
        }
        const user=await User.findOne({email: email.toLowerCase()});
        const ok=user && (await user.comparePassword(password));
        if(!ok) {
            return res.status(401).json({message: 'Invalid email or password.'});
        }
        req.session.userId=user._id.toString();
        res.json({user:user.toSafeJSON()});
    }
    catch(err){
        res.status(500).json({message: 'Server error during login.'});
    }
});
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Could not log out.' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out.' });
  });
});
 router.get('/me', async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: 'Not authenticated.' });
    }
    const user = await User.findById(req.session.userId);
    if (!user) {
      return res.status(401).json({ message: 'Not authenticated.' });
    }
    res.json({ user: user.toSafeJSON() });
  } 
  catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});
 
module.exports = router;