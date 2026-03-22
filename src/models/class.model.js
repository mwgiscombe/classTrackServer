const mongoose = require('mongoose')
const Project = require('./project.model')
const School = require('./school.model')
const User = require('./user.model')


const classSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    school:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'School'
    },
   projects:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
   }],
   users:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'

   }],
   teacher:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
   }
},{
    timestamps: true
})

const Class = mongoose.model('Class', classSchema)

module.exports= Class