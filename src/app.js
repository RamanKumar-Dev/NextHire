const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookieParser());

/* required all the routes here */
const authRouter = require('./routes/auth.routes');

/* using all the routes here */
app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

module.exports = app;