const jwt= require('jsonwebtoken')
const Task = require('../models/task.model')
const Project = require('../models/project.model')

const isAuthenticated = (req, res, next) =>{
    const token = req.cookies.token
    const schoolToken = req.cookies.SchoolToken
    if(!token && !schoolToken){
        return res.status(401).json({
            status: 'FAILED',
            message: 'Please login'
        })
    }

    const authToken = token || schoolToken

        try{
            const {_id} = jwt.verify(authToken, process.env.JWT_SECRET_KEY)
            req._id = _id
            next()
        }catch(error){ 
            return res.status(401).json({
                status: 'FAILED',
                message: 'Please login'
            })

        }


}

const isCreator = async (req, res, next) =>{
    const currentUserId = req._id
    try{
        const task = await Task.findById(req.params.id)
        const project = await Project.findById(req.params.id)
        if(!task && !project){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Not found'

            })
            
        }

        if(task && task.creator._id.toString() != currentUserId.toString()){
            return res.status(403).json({
                status: 'failed',
                message: 'access denied. only the task creator can do this.'
            })
        }

        if(project && project.creator.toString() != currentUserId.toString()){
            return res.status(403).json({
                status: 'failed',
                message: 'access denied. only the project creator can do this.'
            })
        }
            req.task = task
            req.project = project
            next()

    }catch(error){
        return res.status(401).json({
            status: 'FAILED',
            message: 'Not authenticated. Please login'
          })
    }
}
module.exports = {isAuthenticated, isCreator}