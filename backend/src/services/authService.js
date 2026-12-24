const bcrypt = require('bcrypt');
const { createUser,getUserByEmail,updateLastLogin } = require('./usersService');
const httpError = require('../utils/httpError');
const mailService = require('./mailService');

function sendVerificationEmailInBackground(user) {
    setImmediate(() => {
        mailService.sendVerificationEmail(user).catch((err) => {
            console.error('Failed to send verification email:', err.message);
        });
    });
}

 async function register(login, email, password){
    const user = await createUser(login, email, password);
    sendVerificationEmailInBackground(user); 
    return user;
}

async function login(email, password) {
    const user = await getUserByEmail(email)
    const isMatch = await bcrypt.compare(password, user.hashPassword)
    if(!isMatch){
        throw httpError(401, 'Wrong email or password');
    }
    if (user.isBlocked) {
        throw httpError(403, 'This account is blocked')
    }
    const now = new Date()
    await updateLastLogin(user.id);
    return {...user, lastLogin: now}
}

module.exports = {register, login}