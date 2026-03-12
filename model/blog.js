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
         type : mongoose.Schema.Types.ObjectId,
         ref : 'Registration'
    }
 

})

module.exports = mongoose.model("blog", userschema)
