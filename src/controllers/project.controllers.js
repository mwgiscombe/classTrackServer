const User = require('../models/user.model')
const Task = require('../models/task.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Project = require('../models/project.model')

const createProject = async(req, res) =>{
    console.log('BODY RECEIVED:', req.body)
    try{
        const{
            name,
            description,
            deadline,
            creator,
           
            className,
            allowEdits,
            allowDelete,
            allowManageUsers
            
           
        } = req.body
        
      
        const project = await Project.create({
            name,
            description,
            deadline,
            className,
            creator: req._id,
            allowEdits,
            allowDelete,
            allowManageUsers
           
           
        })
        const projectWithCreator = await project.populate('creator', 'firstName lastName school')

        res.status(201).json({
            status: 'SUCCESS',
            message: 'Project created Succesfully',
            project: projectWithCreator
            
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Project could not be created.',
            error: error.message
        })

    }

}

const getProjects = async (req, res) =>{
    try{
        const projects = await Project.find().populate('creator', 'firstName lastName school').populate('className', 'name').populate('users', 'firstName lastName school')
        res.json({
            status:'success',
            projects
        })
    
        
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error'
          })
    }
}

const getProjectsByUser = async (req, res) =>{
    try{
    
        const user = await User.findById(req._id).select('-password')
        const projects = await Project.find({
            $or: [
                { creator: user._id },
                { users: user._id }
            ]
        }).populate('creator', 'firstName lastName school').populate('className', 'name teacher').populate('users', 'firstName lastName school role')
        res.json({
            status:'success',
            data: projects
        })
    
        
    }catch(error){
        console.log(error)
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error',
            error: error.message
          })
    }
}

const updateProject = async (req, res) =>{
    try{
        const project = req.project
       
       const {
      name,
      deadline,
      allowDelete,
      allowEdits,
      allowManageUsers      
       } = req.body

       if(name != undefined) project.name = name
       if(deadline != undefined) project.deadline = deadline
       if(allowDelete != undefined) project.allowDelete = allowDelete
       if(allowEdits != undefined) project.allowEdits = allowEdits
       if(allowManageUsers != undefined) project.allowManageUsers = allowManageUsers
      


       await project.save()
       
        res.status(201).json({
            status: 'SuCCESS',
            message: 'Project updated'
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error',
            error: error.message
          })
    }
}

const deleteProject = async(req, res) =>{
    try{
        const project = req.project
            
        await project.deleteOne()

        res.json({
            status: 'SUCCESS',
            message: 'Project deleted succesfully'
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}

const addUserToProject = async(req, res) =>{
    try{
        const {projectId, userId} = req.body
        const updatedProject = await Project.findByIdAndUpdate(
            projectId,
            {$push: {users: userId}},
            {new: true}
        )

        if(!updatedProject){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Project not found'
            })
        }

        res.json({
            status: 'SUCCESS',
            updatedProject
        })
    }catch(error){
        console.log(error.message)
    }
}

module.exports={
    createProject,
    getProjects,
    getProjectsByUser,
   updateProject,
    deleteProject,
    addUserToProject
}