const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const authService = require('../services/authService')
require('dotenv').config();
const mailService = require('../services/mailService');
const authanticate = require('../middleware/authanticate');



router.post('/register', async (req, res)=>{ 
    try {
        const {login, email, password} = req.body;
        if(!login || !email || !password){
            return res.status(400).json({ error: 'login, email and password are required' });
        }
        const user =  await authService.register(login, email, password);
        const token = jwt.sign({userId:user.id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN})
        res.cookie('token', token, {
            httpOnly:true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        res.status(201).json({'message': 'Registration Successful'})
    } catch (err) {
        res.status(err.status || 500).json({'error':err.message})
    }
})

router.post('/login', async (req, res)=>{
    try {
        const {email, password} = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'email and password are required' });
        }
        const user =  await authService.login(email, password);

        const token = jwt.sign({userId:user.id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN})

        res.cookie('token', token, {
            httpOnly:true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        res.json({'message': 'Sucsesful'})
    } catch (error) {
        res.status(error.status || 500).json({'error':error.message})
    }
    
})

router.get('/me', authanticate, (req, res) => {
    const { hashPassword, ...safeUser } = req.user;
    res.json(safeUser);
});


router.post('/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: 'lax',
        
    });
    res.json({ message: 'Logged out' });
})

router.post('/verify',async (req, res)=>{
    try{
        const {token} = req.body;
        if(!token){
            return res.status(400).json({ error: 'Verification token is required'})
        }
        const result = await mailService.verifyEmail(token);
        res.json(result)
    }catch(err){
        res.status(err.status || 500).json({error:err.message})
    }
})

router.post('/resend-verification', authanticate, async (req, res) => {
    try {
        if (req.user.status === 'Active') {
            return res.status(400).json({ error: 'Email is already verified' });
        }
        await mailService.sendVerificationEmail(req.user);
        res.json({ message: 'Verification email sent' });
    } catch (err) {
        console.error('Failed to resend verification email:', err.message);
        res.status(err.status || 502).json({
            error: err.status ? err.message : 'Failed to send verification email',
        });
    }
});
module.exports = router;