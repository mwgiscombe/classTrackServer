const mongoose = require('mongoose')
const User = require('./user.model')


const noteSchema = mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
},{
    timestamps: true
})

const Note = mongoose.model('Note', noteSchema)

module.exports= Note