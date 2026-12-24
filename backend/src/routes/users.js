const express = require('express');
const router = express.Router();

const usersService = require('../services/usersService');
const sendError = require('../utils/sendError');

router.get('/', async (req, res) => {
    try {
        const result = await usersService.getUsers();
        res.json(result)
    } catch (error) {
        sendError(res, error)
    }
})

router.get('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id)
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid user id' })
        }

        const user = await usersService.getUserById(id);
        res.json(user)
    } catch (error) {
        sendError(res, error)
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid user id' })
        }

        const deleted = await usersService.deleteById(id);
        res.json(deleted)
    } catch (error) {
        sendError(res,error)
    }
})

router.patch('/:id/block', async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid user id' })
        }

        const { isBlocked } = req.body;
        if (typeof isBlocked !== 'boolean') {
            return res.status(400).json({ error: 'isBlocked must be boolean' })
        }

        const user = await usersService.setBlocked(id, isBlocked);
        res.json(user); // { id, login, email, status, isBlocked, lastLogin, createdAt }
    } catch (error) {
        sendError(res, error)
    }
})

module.exports = router;
