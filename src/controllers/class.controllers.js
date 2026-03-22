const User = require('../models/user.model')
const School = require('../models/school.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Class = require('../models/class.model')

const addClass = async(req, res) =>{
    try{
        const{
            name,
            school,
            projects,
            users,
            teacher
        } = req.body
        
        await Class.create({
            name,
            school,
            projects,
            users,
            teacher
        })

        res.status(201).json({
            status: 'SUCCESS',
            message: 'Class created Succesfully',
            
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Class could not be created.'
        })

    }

}




const getCurrentClass = async(req, res) =>{
    try{
        const {id} = req.params
        const CurrentClass = await Class.findById({id})
        if(!CurrentClass){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Class not found'
            })
        }
        res.json({
            status: 'SUCCESS',
            CurrentClass
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}

const getClasses = async(req, res) =>{
    try{
        const classes = await Class.find().populate('school', 'name').populate('teacher', 'firstName lastName title').populate('users', 'firstName lastName')
        if(!classes){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Classes not found'
            })
        }
        res.json({
            status: 'SUCCESS',
            classes
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}
const getClassesByTeacher = async(req, res) =>{
    try{
        
        const classes = await Class.find({teacher: req._id}).populate('school', 'name').populate('teacher', 'firstName lastName title').populate('users', 'firstName lastName')
        
        if(classes.length === 0){
            return res.status(404).json({
                status: 'FAILED',
                message: 'No classes found for this teacher!'
            })
        }

        res.json({
            status: 'SUCCESS',
            classes
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}

const getClassesByUser = async(req, res) =>{
    try{
        
        const classes = await Class.find({
            $or:[
                {teacher: req._id},
                {users: req._id}
            ]}).populate('school', 'name').populate('teacher', 'firstName lastName title').populate('users', 'firstName lastName')
        
       

        res.json({
            status: 'SUCCESS',
            classes
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server',
            error: error.message
        })
        
    }
}

const leaveClass = async (req, res) => {
    try {
        const { classId } = req.body
        const updatedClass = await Class.findByIdAndUpdate(
            classId,
            { $pull: { users: req._id } },
            { new: true }
        )
        res.json({ status: 'SUCCESS', updatedClass })
    } catch (error) {
        res.status(500).json({ status: 'FAILED', message: error.message })
    }
}


const deleteClass = async(req, res) =>{
    try{
        const {id} = req.params
        const classToDelete = await Class.findByIdAndDelete(id)
            
      

        res.json({
            status: 'SUCCESS',
            message: 'Class deleted succesfully'
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server',
            error: error.message
        })
        
    }
}
const addUserToClass = async(req, res) =>{
    try{
        const {classId, userId} = req.body
        const updatedClass = await Class.findByIdAndUpdate(
            classId,
            {$push: {users: userId}},
            {new: true}
        )

        if(!updatedClass){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Class not found'
            })
        }

        res.json({
            status: 'SUCCESS',
            updatedClass
        })
    }catch(error){
        console.log(error.message)
    }
}

module.exports={
    addClass,
    getClasses,
    leaveClass,
    getClassesByTeacher,
    getClassesByUser,
    getCurrentClass,
    deleteClass,
    addUserToClass
}