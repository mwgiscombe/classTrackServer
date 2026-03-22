const express = require ('express')
const router = express.Router()

const { isAuthenticated } = require('../middlewares/auth')
// const {logger} = require('../middlewares/logger')

const {
    addClass,
    getClasses,
    getClassesByTeacher,
    getCurrentClass,
    deleteClass,
    addUserToClass,
    leaveClass,
    getClassesByUser
  
} = require('../controllers/class.controllers')


router.get('/', isAuthenticated, getClasses)
router.get('/user', isAuthenticated, getClassesByUser)
router.get('/teacher/:id', isAuthenticated, getClassesByTeacher)

router.post('/add', addClass)

router.get('/current-class', isAuthenticated, getCurrentClass)

router.delete('/:id', isAuthenticated, deleteClass)

router.put('/add-user-to-class', isAuthenticated, addUserToClass)
router.put('/leaveClass', isAuthenticated, leaveClass)

module.exports = router