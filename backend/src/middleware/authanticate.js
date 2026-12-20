const jwt = require('jsonwebtoken');
const prisma = require('../db/prisma');

async function authanticate(req, res, next) {
    try {
        const token = req.cookies?.token;
        if (!token) return res.status(401).json({ error: 'Unauthorized' });
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = await prisma.user.findUnique({ where: { id: payload.userId } });
        if (!user) return res.status(401).json({ error: 'Unauthorized' });
        if (user.status === 'Blocked') return res.status(403).json({ error: 'Account is blocked' });
        req.user = user;
        next();
    } catch {
        return res.status(401).json({ error: 'Unauthorized' });
    }
}

module.exports = authanticate;