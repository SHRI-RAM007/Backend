const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
    name: { 
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    tags: {
        type: String,
        required: [true, "Tags are required"],
        trim: true
    },
    imageUrl: {
        type: String,
        required: false
    },
    videoUrl: {
        type: String,
        required: false
    }
}, 
{
    timestamps: true
});

// post middleware

fileSchema.post('save', async function(doc) {
    try{
        console.log("DOC", doc);

        let transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            auth:{
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS
            }
        }); 
    }
    catch (error) {
     console.error(error);
    }
});

const File = mongoose.model('File', fileSchema);
module.exports = File;

