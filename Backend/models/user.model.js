const {default: mongoose} = require('mongoose');

const schema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Please provide a username'],
        unique: true,
    },
    email:{
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlength: 6,
        select: false,
    },
    role: {
        type: String,
        enum: ['librarian', 'admin', 'super'],
       required: [true, 'Please provide a role'],
    },
    
}, {timestamps:true});

const User = mongoose.model('User', schema);
module.exports = User;