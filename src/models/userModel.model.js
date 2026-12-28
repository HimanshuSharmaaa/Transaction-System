const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email is Required Field'],
        trim: true,
        lowercase: true,
        unique: [true, 'Email Address must be Unique'],
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/]
    },
    name: {
        type: String,
        required: [true, 'Name is Required Field.'],
        minLength: [3, 'Name must be 3 charcter long']
    },
    password: {
        type: String,
        reqiured: [true, 'Password is Required Field'],
        minLength: [6, 'Password must be 6 character long']
    },
    systemUser: {
        type: Boolean,
        default: false,
        immutable: true,
        select: false
    }
},{
    timestamps: true
});

const userModel = mongoose.model('User', userSchema);
module.exports = userModel;