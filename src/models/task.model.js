const mongoose = require('mongoose')
const User = require('./user.model')
const Project = require('./project.model')

const noteSchema = mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
},{
    timestamps: true
})

const taskSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3
    },
    description:{
        type: String, 
        default: ''
         },
    priority:{
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    status:{
        type: String,
        enum: ['ToDo', 'Doing', 'Done'],
        default: 'ToDo'
    },
    deadline:{
        type: Date,
    },
   
    creator:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignee:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
        
    },
    project:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project'
    },
    notes:[noteSchema]
   
},{
    timestamps: true
})

const Task = mongoose.model('Task', taskSchema)

module.exports = Task