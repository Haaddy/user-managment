const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
const port = 3000;
const usersRouter = require('./src/routes/users')
const authRouter = require('./src/routes/auth');
const authanticate = require('./src/middleware/authanticate');

app.use(express.json())
app.use(cookieParser())

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/users', authanticate, usersRouter);
app.use('/auth', authRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});