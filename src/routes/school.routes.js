const express = require ('express')
const router = express.Router()

const { isAuthenticated } = require('../middlewares/auth')
// const {logger} = require('../middlewares/logger')

const {
    getSchools,
    signupSchool,
    loginSchool,
    logoutSchool,
    getCurrentSchool
} = require('../controllers/school.controllers')


router.get('/', getSchools)
router.post('/signup', signupSchool)
router.post('/login', loginSchool)
router.post('/logout', logoutSchool)
router.get('/current-school', isAuthenticated, getCurrentSchool)

module.exports = router