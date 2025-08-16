//app create
const express = require('express');
const app = express();

//PORT find krna hai
require('dotenv').config();
const PORT = process.env.PORT || 3000;

//middlewares add krne hai
app.use(express.json());
const fileupload = require('express-fileupload');
app.use(fileupload({
    createParentPath: true,
    useTempFiles : true,
    tempFileDir : '/tmp/'

}));

// db connect krna hai
const db = require('./config/database');
db.connectDB();
//cloud se connect krna hai
const cloudinary = require('./config/cloudinary');
cloudinary.cloudinaryConnect();
//api routes mount krna hai
const Upload = require('./routes/FileUpload');
app.use('/api/v1/upload', Upload);

// Add basic error handling
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

//activate server
app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
});