const express = require ('express')
const router = express.Router()

const { isAuthenticated } = require('../middlewares/auth')


const {
     signupUser,
        loginUser,
        getCurrentUser,
        logoutUser,
        getUsers,
        getUsersBySchool,
        getUsersByClass,
        getUsersByProject,
       
} = require('../controllers/user.controllers')


router.get('/', isAuthenticated, getUsers)
router.get('/school/:id', getUsersBySchool)
router.get('/class/:id', getUsersByClass)
router.get('/project/:id', getUsersByProject)
router.post('/signup', signupUser)
router.post('/login', loginUser)
router.post('/logout', logoutUser)
router.get('/current-user', isAuthenticated, getCurrentUser)


module.exports = router