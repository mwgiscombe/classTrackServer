
const dotenv = require ('dotenv')
dotenv.config()
const express = require('express')
const mongoose = require('mongoose')
const app = express()

const cors = require('cors')
const cookieParser = require('cookie-parser')
const userRoutes = require('./src/routes/user.routes')
const taskRoutes = require('./src/routes/task.routes')
const schoolRoutes = require('./src/routes/school.routes')
const projectRoutes = require('./src/routes/project.routes')
const classRoutes = require('./src/routes/class.routes')

const PORT = process.env.PORT

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true
}
 ))



app.use('/users', userRoutes)
app.use('/tasks', taskRoutes)
app.use('/schools', schoolRoutes)
app.use('/projects', projectRoutes)
app.use('/classes', classRoutes)


app.get('/', (req, res) => {
    res.json({
        message:'Server is ready',
        now: new Date()
    })
})




mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
    app.listen(PORT, ()=>{
        console.log(`i am Godzilla on ${PORT}`)
         })
    }).catch(()=>{
        console.log('I can not connect, sire')
    })