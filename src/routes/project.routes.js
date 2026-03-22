const express = require ('express')
const router = express.Router()

const { isAuthenticated, isCreator } = require('../middlewares/auth')
const {fetchProject} =require('../middlewares/fetchProject')

const {
    getProjects,
    getProjectsByUser,
    createProject,
    updateProject,
    deleteProject,
    addUserToProject
} = require('../controllers/project.controllers')

router.use(isAuthenticated)

router.get('/', getProjects)
router.get('/byUser', getProjectsByUser)
router.post('/create', createProject)
router.patch('/:id', isAuthenticated, fetchProject, updateProject)
router.put('/add-user-to-project', isAuthenticated, addUserToProject)
router.delete('/:id', fetchProject, deleteProject)

module.exports = router