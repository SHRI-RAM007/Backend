const mongoose = require('mongoose');

require('dotenv').config();

exports.connectDB = () => {
    mongoose.connect(process.env.MONGO_URL, {
    })

.then(() => {
    console.log('MongoDB connected successfully');
})
.catch((error) => {
    console.error('MongoDB connection failed:');
    console.error(error);
    process.exit(1); // Exit the process with failure
});
}