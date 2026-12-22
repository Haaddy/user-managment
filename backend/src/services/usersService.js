const bcrypt = require('bcrypt');
const prisma = require('../db/prisma');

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
    
    const existingEmail = await prisma.user.findUnique({where:{email:normalizeEmail}});
    
    if (existingEmail){
        throw new Error("User with this email already exist")
    }
    
    const hashPassword =await bcrypt.hash(password,10);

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

async function getUserByEmail(email) {
    const user = await prisma.user.findUnique({
        where: { email: email.trim().toLowerCase() },
    });
    if (!user) throw new Error('Wrong email or password');
    return user;
}
// async function changeStatus(id, newStatus){
//     const user = await prisma.user.findUnique({where:{id:id},select: { id: true },});
//     if(!user) {
//         throw new Error("User not Found");
//     }
//     return prisma.user.update({
//         where: {id:id},
//         data:{status:newStatus},
//         select: { id: true },
//     })
// }

async function setBlocked(id, isBlocked) {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new Error('User not Found');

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