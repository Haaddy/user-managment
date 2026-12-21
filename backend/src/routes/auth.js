const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const authService = require('../services/authService')
require('dotenv').config();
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
        res.status(409).json({'error':err.message})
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
        res.status(401).json({'error':error.message})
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

module.exports = router;