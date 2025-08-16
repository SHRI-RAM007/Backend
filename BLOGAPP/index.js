const express = require('express');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const blog = require('./routes/blog');

app.use('/api/v1', blog);

const connectWithDb = require('./config/database');
connectWithDb();

app.listen(3000, () => {
  console.log('Server is running on port 4000');
});

app.get('/', (req, res) => {
  res.send(`<h1>Hello, World! BABY BACKEND SEEKH RHA HOON<?h1>`);
});