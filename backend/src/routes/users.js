const express = require('express');
const router = express.Router();

const usersService = require('../services/usersService')
const ALLOWED_STATUSES = ['Unverified', 'Active', 'Blocked'];

router.get('/',  async (req,res)=>{
    const result = await usersService.getUsers();
    res.json(result)
    
})

router.get('/:id', async (req, res)=>{
    try{
        const id = Number(req.params.id)
        const user = await usersService.getUserById(id);
        res.json(user)
    }catch(err){
        res.status(500).json({'error': err.message})
    }
    
})

router.delete('/:id', async (req, res)=>{
    try {
        const id = Number(req.params.id);
        const deleted= await usersService.deleteById(id);
        res.json(deleted)
    } catch (error) {
        res.json(error.message)
    }
    
})

// router.patch('/:id/status',  async (req, res) =>{
//     try {
//         const id = Number(req.params.id);
//         const status = req.body.status;
//         if(!ALLOWED_STATUSES.includes(status)){
//            return res.status(400).json({ error: 'Invalid status' });
//         }

//         const user = await usersService.changeStatus(id,status)
//         res.json(user)
//     } catch (error) {
//         res.json(error.message)
//     }
    
// })

router.patch('/:id/block', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { isBlocked } = req.body;
    if (typeof isBlocked !== 'boolean') {
      return res.status(400).json({ error: 'isBlocked must be boolean' });
    }

    const user = await usersService.setBlocked(id, isBlocked);
    res.json(user); // { id, login, email, status, isBlocked, lastLogin, createdAt }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// router.post('/create', async (req, res)=>{
//     try {
//         const {login, email, password} = req.body;
//         const result = await usersService.createUser(login, email, password)
//         res.json(result)
//     } catch (error) {
//         res.json(error.message)
//     }
    
    
// })
module.exports = router;