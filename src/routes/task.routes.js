const express = require ('express')
const router = express.Router()

const { isAuthenticated, isCreator } = require('../middlewares/auth')
const {fetchTask} = require('../middlewares/fetchTask')

const {
   getTasks,
   getTasksByUser,
   getTasksByProject,
    createTask,
   updateTask,
    deleteTask
} = require('../controllers/task.controllers')

router.use(isAuthenticated)

router.get('/', getTasks)
router.get('/myTasks', getTasksByUser)
router.get('/project/:projectId', getTasksByProject)
router.post('/create', createTask)
router.patch('/:id', isAuthenticated, fetchTask, updateTask)
router.delete('/:id', isAuthenticated, fetchTask, deleteTask)

module.exports = router