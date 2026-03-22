const Project = require("../models/project.model")

const fetchProject = async (req, res, next) => {
    try {
        
        const project = await Project.findById(req.params.id)
        if (!project) {
            return res.status(404).json({
                status: 'FAILED',
                message: 'Task not found'
            })
        }
        req.project = project
        next()
    } catch (error) {
        return res.status(500).json({
            status: 'FAILED',
            message: 'Server error'
        })
    }
}

module.exports = {fetchProject}