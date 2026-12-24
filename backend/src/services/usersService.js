const bcrypt = require('bcrypt');
const prisma = require('../db/prisma');
const httpError = require('../utils/httpError');

const PUBLIC_USER_FIELDS = {
    id: true,
    login: true,
    email: true,
    status: true,
    isBlocked:true,
    lastLogin: true,
    createdAt: true,
};

async function getUsers(){
    const users = await prisma.user.findMany({select:PUBLIC_USER_FIELDS})
    return users;
}

async function createUser(login, email, password) {
    const normalizeEmail = email.trim().toLowerCase();
    const hashPassword =await bcrypt.hash(password,10);
    try{
        const user = await prisma.user.create({
            data:{
            login,
            email : normalizeEmail,
            hashPassword,
            lastLogin: new Date()
            },
            select: PUBLIC_USER_FIELDS
        })
        return user;
    }catch(err){ // solution 
        if (err.code === 'P2002') {
            throw httpError(409, 'User with this email already exists');
        }
        throw err;
    }
    
    
}

async function deleteById(id) {
    const user = await prisma.user.findUnique({where:{id:id}, select:PUBLIC_USER_FIELDS});
    if(!user){
        throw httpError(404, "User not Found");
    }

    await prisma.user.delete({where: {id:id}});

    return {'message': 'User Sucsesful deleted'};
}

async function getUserById(id) {
    const user = await prisma.user.findUnique({where:{id:id},select:PUBLIC_USER_FIELDS});
    if(!user){
        throw httpError(404, "User not Found");
    }
    return user
}

async function getUserByEmail(email) {
    const user = await prisma.user.findUnique({
        where: { email: email.trim().toLowerCase() },
    });
    if (!user) throw httpError(401, 'Wrong email or password');
    return user;
}
async function setBlocked(id, isBlocked) {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw httpError(404, 'User not Found');

  return prisma.user.update({
    where: { id },
    data: { isBlocked },
    select: PUBLIC_USER_FIELDS,
  });
}

async function updateLastLogin(id) {
    await prisma.user.update({
        where: { id },
        data: { lastLogin: new Date() },
    });
}

module.exports = {getUsers, createUser, deleteById, getUserById,getUserByEmail, updateLastLogin, setBlocked}