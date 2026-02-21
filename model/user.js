const mongoose = require('mongoose')

const userschema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'please enter your name']
    },
    email: {
        type: String,
        required: [true, 'please enter your Email'],
        unique: [true, "This Email already exists. Please use a different one."]
    },
    password: {
        type: String,
        required: [true, 'please enter your password'],
        minlength: [8, 'Password must be at least 8 characters long']
    }

})

module.exports = mongoose.model("Registration", userschema)
