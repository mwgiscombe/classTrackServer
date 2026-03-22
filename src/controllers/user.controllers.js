const { useState } = require('react')
const Class = require('../models/class.model')
const Project = require('../models/project.model')
const School = require('../models/school.model')
const User = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


const signupUser = async(req, res) =>{
    try{
        const{
            role,
            title,
            firstName,
            lastName,
            email, 
            password,
            schoolCode,
            school
                } = req.body
        
        if(password.length<5){
         return   res.status(400).json({
                status: 'FAILED',
                message: 'password must be longer than 5 characters!'
            })
        }

        let schoolExists = null

        if(role == 'teacher'){
         schoolExists = await School.findOne({codes:{$in: [schoolCode]}})
        }else if(role == 'student'){
            schoolExists = await School.findOne({schoolCode})

        }

        if(!schoolExists){
            return res.status(400).json({
                status: 'FAILED',
                message: `We couldn't find that school code. Please check it and try again.`
            })
        }

        let mySchool = null
        if(role == 'teacher'){
            mySchool = await School.findOne({codes:{$in: [schoolCode]}})
            
           }else if(role == 'student'){
               mySchool = await School.findOne({schoolCode})
   
           }

        const encryptedPassword = await bcrypt.hash(password, 10)
        await User.create({
            role,
            title,
            firstName,
            lastName,
            email,
            password: encryptedPassword, 
            schoolCode,
            school: mySchool._id
        })
        if (role == 'teacher') {
            await School.updateOne(
                { _id: mySchool._id },
                { $pull: { codes: schoolCode } }
            )
        }

        res.status(201).json({
            status: 'SUCCESS',
            message: 'Account created Succesfully',
            
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Account could not be created!',
            error: error.message
        })

    }

}

const loginUser = async (req, res) =>{
    try{
        const{
            email,
            password
        } = req.body
        
       if(!email || !password){
        return res.status(400).json({
            status: 'FAILED',
            message: 'Email and password are required'
        })
       }
       const user =  await User.findOne({ email,})
       if(!user){
        return res.status(401).json({
            status: 'FAILED',
            message: 'Invalid Creds dude'
        })
       }

       const doesPwdMatch = await bcrypt.compare(password, user.password)
       if(!doesPwdMatch){
        return res.status(401).json({
            status: 'failed',
            message: 'ivalid'
        })
       }


       const {_id,
        firstName,
        lastName,
        school,
        role
    } = user
       const expirySeconds = 3*60*60 
       const token = jwt.sign({_id}, process.env.JWT_SECRET_KEY, {expiresIn: expirySeconds})

       //save token in cookie
       res.cookie('token', token,{
        httpOnly: true,
       maxAge: expirySeconds * 1000
        })

     

        res.json({
            status: 'SUCCESS',
            message: `Welcome back, ${user.firstName}`,
            user: {_id,
                firstName,
                lastName,
                school,
                role
            } 
            
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Can not sign in.'
        })

    }
}

const logoutUser = async(req, res) =>{
    try{
        res.clearCookie('token')
        res.json({
            status: 'SUCCESS',
            message: 'User logged out succesfully mofo.'
        })

    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error. You are stuck here forever.'
        })
        
    }
}

const getCurrentUser = async(req, res) =>{
    try{
        const user = await User.findById(req._id).select('-password')
        if(!user){
            return res.status(404).json({
                status: 'FAILED',
                message: 'User not found'
            })
        }
        res.json({
            status: 'SUCCESS',
            user
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}

const getUsers = async(req, res) =>{
    try{
        const users = await User.find().populate('school', 'name')
        if(!users.length){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Users not found'
            })
        }
        res.json({
            status: 'SUCCESS',
            users
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}

const getUsersBySchool = async(req, res) =>{
    try{
        const {id} =req.params
        const school = await School.findById(id)

        if(!school){
            return res.status(404).json({
                status: 'FAILED',
                message: 'School not found'
            })
        }


        const users = await User.find({school: id})
        if(!users){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Users not found'
            })
        }

       
        res.json({
            status: 'SUCCESS',
            users
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server',
            error: error.message
        })
        
    }
}

const getUsersByClass = async(req, res) =>{
    try{
        const {id} =req.params
        const userClass = await Class.findById(id).populate('users', 'firstName lastName')

        if(!userClass){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Class not found'
            })
        }


        const users = await User.find({class: id}).select('firstName lastName school')
        if(!users){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Users not found'
            })
        }

       
        res.json({
            status: 'SUCCESS',
            users
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server',
            error: error.message
        })
        
    }
}

const getUsersByProject = async(req, res) =>{
    try{
        const {id} =req.params
        const project = await Project.findById(id)

        if(!project){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Project not found'
            })
        }


        const users = await User.find({project: id}).select('firstName lastName school')
        if(!users){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Users not found'
            })
        }

       
        res.json({
            status: 'SUCCESS',
            users
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server',
            error: error.message
        })
        
    }
}



module.exports={
    signupUser,
    loginUser,
    getCurrentUser,
    logoutUser,
    getUsers,
    getUsersBySchool,
    getUsersByClass,
    getUsersByProject,
    
}