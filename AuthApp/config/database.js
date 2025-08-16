const mongoose = require('mongoose');

require('dotenv').config();
exports.connect = () => {
   mongoose.connect (process.env.MONGO_URI)
      .then(() => {
         console.log('Database connected successfully');
      })
      .catch((err) => {
         console.error('Database connection failed:');
         console.error(err);
         process.exit(1);
      });
}