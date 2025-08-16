const express = require('express');
const app = express();

const bodyParser = require('body-parser');
app.use(bodyParser.json());

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

app.get('/', (req, res) => {
  res.send('Hello, World! Welcome to my server.');
});

app.post('/api/cars', (req, res) => {
    const {name , brand } = req.body;
    console.log(name);
    console.log(brand);
    res.send("Car Submitted Successfully");

})

const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mydatabase', { 
  //  useNewUrlParser: true, 
  //  useUnifiedTopology: true 
  })
.then(() => {
  console.log('Connected to MongoDB');
})
.catch(err => { 
  console.error('Error connecting to MongoDB:', err);
});

