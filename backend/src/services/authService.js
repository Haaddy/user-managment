const bcrypt = require('bcrypt');
const { createUser,getUserByName,updateLastLogin } = require('./usersService');


 async function register(login, email, password){
    const user = await createUser(login, email, password);
    return user;

}

async function login(login, password) {
    const user = await getUserByName(login)
    if (!user) {
        throw new Error('Wrong login or password');
    }
    const isMatch = await bcrypt.compare(password, user.hashPassword)
    if(!isMatch){
        throw new Error('Wrong login or password');
    }
    if(user.status === 'Blocked'){
        throw new Error('This account is blocked')
    }
    const now = new Date()
    await updateLastLogin(user.id);
    return {...user, lastLogin: now}
}

module.exports = {register, login}