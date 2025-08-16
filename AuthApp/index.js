const express = require('express');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 4000;

const cookieParser = require('cookie-parser');
app.use(cookieParser());
app.use(express.json());

require('./config/database').connect();

const user = require('./routes/user');
app.use('/api/v1', user);

app.get('/', (req, res) => {
    res.json({
        success: true,  
         message: "Welcome to the home route",

      });
});

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
});