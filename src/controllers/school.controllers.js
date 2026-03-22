const User = require('../models/user.model')
const School = require('../models/school.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


const signupSchool = async(req, res) =>{
    try{
        const{
            name,
            email, 
            password,
            spots,
            schoolCode,
            codes
        } = req.body
        
        if(password.length<5){
            res.status(400).json({
                status: 'FAILED',
                message: 'password must be longer than 5 characters!'
            })
        }

        const existingSchool = await School.findOne({email})
        const existingUser = await User.findOne({email})

        if(existingSchool || existingUser){
            return res.status(409).json({
                status: 'FAILED',
                message: 'An account with that email already exists. Please login'

            })
        }
        const encryptedPassword = await bcrypt.hash(password, 10)
        await School.create({
            name,
            email,
            password: encryptedPassword, 
            spots, 
            schoolCode,
            codes
        })

        



        res.status(201).json({
            status: 'SUCCESS',
            message: 'School account created Succesfully',
            
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'School account could not be created.'
        })

    }

}

const loginSchool = async (req, res) =>{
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
       const school =  await School.findOne({ email,})
       if(!school){
        return res.status(401).json({
            status: 'FAILED',
            message: 'Invalid Creds dude'
        })
       }

       const doesPwdMatch = await bcrypt.compare(password, school.password)
       if(!doesPwdMatch){
        return res.status(401).json({
            status: 'failed',
            message: 'ivalid'
        })
       }


       const {_id,
        name,
        spots
    } = school
       const expirySeconds = 3*60*60 
       const schoolToken = jwt.sign({_id}, process.env.JWT_SECRET_KEY, {expiresIn: expirySeconds})

       //save token in cookie
       res.cookie('SchoolToken', schoolToken,{
        httpOnly: true,
       maxAge: expirySeconds * 1000
        })

     

        res.json({
            status: 'SUCCESS',
            message: `Welcome back, ${school.name}`,
            school: {_id,
                name,
                email,
                spots
            } 
            
        })
    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Can not sign in.'
        })

    }
}

const logoutSchool = async(req, res) =>{
    try{
        res.clearCookie('SchoolToken')
        res.json({
            status: 'SUCCESS',
            message: 'School logged out succesfully mofo.'
        })

    }catch(error){
        res.status(500).json({
            status: 'FAILED',
            message: 'Server error. You are stuck here forever.'
        })
        
    }
}

const getCurrentSchool = async(req, res) =>{
    try{
        const school = await School.findById(req._id).select('-password')
        if(!school){
            return res.status(404).json({
                status: 'FAILED',
                message: 'School not found'
            })
        }
        res.json({
            status: 'SUCCESS',
            school
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}

const getSchools = async(req, res) =>{
    try{
        const schools = await School.find()
        if(!schools){
            return res.status(404).json({
                status: 'FAILED',
                message: 'Schools not found'
            })
        }
        res.json({
            status: 'SUCCESS',
            schools
        })

    }catch(error){
        return res.status(500).json({
            status: 'FAILED',
            message: 'Seomthing went wrong in the server'
        })
        
    }
}


module.exports={
    signupSchool,
    loginSchool,
    getCurrentSchool,
    logoutSchool,
    getSchools
}