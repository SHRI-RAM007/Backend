const express = require('express');
const app = express();

const bcrypt = require('bcrypt');

app.get('/', (req, res) => {
    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash("pololooooloooloo", salt, (err, hash) => {
            console.log(hash);
        });
    });
});
app.listen(3000)