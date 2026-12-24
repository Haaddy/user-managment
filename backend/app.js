const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;
const usersRouter = require('./src/routes/users')
const authRouter = require('./src/routes/auth');
const authanticate = require('./src/middleware/authanticate');
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');

app.use(express.json())
app.use(cookieParser())
app.use(express.static(frontendDistPath));

app.get('/users', (req, res, next) => {
    if (req.headers.accept?.includes('text/html')) {
        return res.sendFile(path.join(frontendDistPath, 'index.html'));
    }
    next();
});

app.use('/users', authanticate, usersRouter);
app.use('/auth', authRouter)
app.use((req, res, next) => {
    if (req.method === 'GET' && req.headers.accept?.includes('text/html')) {
        return res.sendFile(path.join(frontendDistPath, 'index.html'));
    }
    next();
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});