const Task = require("../models/task.model")

const fetchTask = async (req, res, next) => {
    try {
      
        const task = await Task.findById(req.params.id)
        if (!task) {
            return res.status(404).json({
                status: 'FAILED',
                message: 'Task not found'
            })
        }
        req.task = task
        next()
    } catch (error) {
        return res.status(500).json({
            status: 'FAILED',
            message: 'Server error'
        })
    }
}

module.exports = {fetchTask}


 

    