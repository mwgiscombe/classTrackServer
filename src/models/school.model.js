const mongoose = require('mongoose')


const schoolSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
   
    email:{
        type: String, 
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
        minLength: 5
    },
    spots: Number,
    schoolCode:{
        type: String
    },
   codes:[
    {
        type: String
    }
   ]
},{
    timestamps: true
})

const School = mongoose.model('School', schoolSchema)

module.exports= School