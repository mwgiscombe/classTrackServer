const User = require('../models/user.model')
const Task = require('../models/task.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Project = require('../models/project.model')

const createTask = async(req, res) =>{
    console.log('BODY RECEIVED:', req.body)
    try{
        const{
            title,
            description,
            priority,
            status,
            deadline,
            project,
            notes
           
        } = req.body
        
      
        const task = await Task.create({
            title,
            description,
            priority,
            status,
            deadline,
            project,
            creator: req._id,
            assignee: req._id,
            notes
        })
        const taskWithCreator = await task.populate('creator', 'firstName lastName').populate('assignee', 'firstName lastName').populate('notes.author', 'firstName lastName')

        res.status(201).json({
            status: 'SUCCESS',
            message: 'Task created Succesfully',
            task: taskWithCreator
            
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Task could not be created.',
            error: error.message
        })

    }

}

const getTasks = async (req, res) =>{
    try{
        const tasks = await Task.find().populate('creator', 'firstName lastName school').populate('assignee', 'firstName lastName school').populate('notes.author', 'firstName lastName').populate('project', 'name users className')
        res.json({
            status:'success',
            tasks
        })
    
        
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error'
          })
    }
}


const getTasksByUser = async (req, res) =>{
    try{
       
        const tasks = await Task.find({
            $or:[
                {creator: req._id},
                {assignee: req._id}
            ]
        })
        .populate('creator', '_id firstName lastName school').populate('assignee', '_id firstName lastName school').populate('notes.author', 'firstName lastName role title').populate('project', 'name')
        

        

        res.json({
            status:'success',
            tasks
        })
    
        
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error'
          })
    }
}

const getTasksByProject = async (req, res) =>{
    try{
        const {projectId} = req.params
        const tasks = await Task.find(
            {project: projectId }
        ).populate('creator', 'firstName lastName school').populate('assignee', 'firstName lastName school').populate('notes.author', 'firstName lastName role title').populate('project', 'name users className')
        res.json({
            status:'success',
            tasks
        })
    
        
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error'
          })
    }
}
const updateTask = async (req, res) =>{
    try{
        const task = req.task
        
      
       
       const {
        title,
        description,
        priority,
        status,
        deadline,
        assignee,
        project,
        notes
       } = req.body

       if(title != undefined){
        task.title=title
       }
       if(description != undefined) task.description = description
       if(priority != undefined) task.priority = priority
       if(status != undefined) task.status = status
       if(deadline != undefined) task.deadline = deadline
       if(assignee != undefined) task.assignee = assignee
       if(project != undefined) task.project = project
       if(notes != undefined) task.notes = notes


       await task.save()
       
        res.status(201).json({
            status: 'SuCCESS',
            message: 'task updated'
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error'
          })
    }
}

const deleteTask = async(req, res) =>{
    try{
        const task = req.task
            
        await task.deleteOne()

        res.json({
            status: 'SUCCESS',
            message: 'task deleted succesfully'
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}

module.exports={
    createTask,
    getTasks,
    getTasksByUser,
    getTasksByProject,
   updateTask,
    deleteTask
}