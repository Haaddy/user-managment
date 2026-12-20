const bcrypt = require('bcrypt');
const prisma = require('../db/prisma');

const PUBLIC_USER_FIELDS = {
    id: true,
    login: true,
    email: true,
    status: true,
    lastLogin: true,
    createdAt: true,
};

async function getUsers(){
    const users = await prisma.user.findMany({select:PUBLIC_USER_FIELDS})
    return users;
}

async function createUser(login, email, password) {
    const normalizeEmail = email.trim().toLowerCase();
    const normalizeLogin = login.trim().toLowerCase();
    const existingEmail = await prisma.user.findUnique({where:{email:normalizeEmail}});
    const existingLogin = await prisma.user.findUnique({where:{login:normalizeLogin}});
    if (existingEmail){
        throw new Error("User with this email already exist")
    }
    if(existingLogin){
        throw new Error("User with this login already exist")
    }
    const hashPassword =await bcrypt.hash(password,10);

    const user = await prisma.user.create({
        data:{
        login: normalizeLogin,
        email : normalizeEmail,
        hashPassword,
        lastLogin: new Date()
        },
        select: PUBLIC_USER_FIELDS
    })
    return user;
}

async function deleteById(id) {
    const user = await prisma.user.findUnique({where:{id:id}, select:PUBLIC_USER_FIELDS});
    if(!user){
        throw new Error("User not Found");
    }

    await prisma.user.delete({where: {id:id}});

    return {'message': 'User Sucsesful deleted'};
}

async function getUserById(id) {
    const user = await prisma.user.findUnique({where:{id:id},select:PUBLIC_USER_FIELDS});
    if(!user){
        throw new Error("User not Found");
    }
    return user
}

async function getUserByName(login) {
    const user = await prisma.user.findUnique({where:{login:login.trim().toLowerCase()},})
    if(!user){
        throw new Error("user not Found")
    }
    return user
}
async function changeStatus(id, newStatus){
    const user = await prisma.user.findUnique({where:{id:id},select: { id: true },});
    if(!user) {
        throw new Error("User not Found");
    }
    return prisma.user.update({
        where: {id:id},
        data:{status:newStatus},
        select: { id: true },
    })
}

async function updateLastLogin(id) {
    await prisma.user.update({
        where: { id },
        data: { lastLogin: new Date() },
    });
}

module.exports = {getUsers, createUser, deleteById, getUserById, changeStatus,getUserByName, updateLastLogin}