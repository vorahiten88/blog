const mongoose = require('mongoose')

const userschema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'please enter your name']
    },
    description: {
        type: String,
        required: [true, 'please enter your description'],
      
    },
    title: {
        type: String,
        required: [true, 'please enter your title']
    },
    image: {
        type: String,
        required: [true, 'please enter your image']
    },
    userid : {
        type : String,
        required : [true,'please enter your userid']
    }
 

})

module.exports = mongoose.model("blog", userschema)
