const mongoose = require('mongoose')
const User = require('./user.model')
const School = require('./school.model')
const Class = require('./class.model')


const projectSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    descripton: String,
    deadline:{
        type: Date,
    },
     allowEdits:{
            type: Boolean,
            default: true,
        },
    allowDelete:{
            type: Boolean,
            default: false,
        },
    allowManageUsers:{
        type: Boolean,
        default: true
    },
creator:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
users:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
}],
className:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class'
}
   
},{
    timestamps: true
})

const Project = mongoose.model('Project', projectSchema)

module.exports= Project