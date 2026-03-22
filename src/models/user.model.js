const mongoose = require('mongoose')
const School = require ('./school.model')
const Class = require('./class.model')


const userSchema = mongoose.Schema({
    role:{
        type: String,
        enum: ['teacher', 'student']
        
    },
    title: String,
    firstName: {
        type: String,
        required: true
    },
    lastName:{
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
    schoolCode:{
        type: String,
    },
    class:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Class'
    }],
    
    school:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'School'
    }
},{
    timestamps: true
})

const User = mongoose.model('User', userSchema)

module.exports= User