const router = require('express').Router() 
const Hotel = require('../models/Hotel')
const Room = require('../models/Room')

router.get('/',async(req,res)=>{
    const allRooms = await Room.find().populate('hotel')
    console.log(allRooms)
    // res.render('all-rooms.ejs')
    })

router.get('/new', async (req,res) =>{
    try{
        const allHotel = await Hotel.find()
        res.render('create-room.ejs',{allHotel:allHotel})

    }
    catch(err){
        console.log("Error on createing room",err)
    }
})


router.post('/new', async(req,res)=>{
    const createdRoom = await Room.create(req.body)
    res.redirect('/rooms/new')})



module.exports = router