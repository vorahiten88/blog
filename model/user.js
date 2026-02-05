const mongoose = require('mongoose')

const userschema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'please enter your name']
    },
    email: {
        type: String,
        required: [true, 'please enter your Email'],
        unique: [true,"this email already exits,please different one"]
    },
    password: {
        type: String,
        required: [true, 'please enter your password']
    },
 
})

module.exports = mongoose.model("Registration", userschema)
