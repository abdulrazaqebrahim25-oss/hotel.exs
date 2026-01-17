const mongoose= require('mongoose')
// const Hotel = require('./Hotel')

// Schema 

const roomsSchema = new mongoose.Schema({
    roomNumber: {type: Number, required: true},
    space: {type: Number, max: 100, min: 10},
    hotel: {type: mongoose.Schema.Types.ObjectId,
        ref: 'Hotel'
    }
}) 

const Room = mongoose.model('Room',roomsSchema) 

module.exports = Room
