const mongoose = require('mongoose')

const Hotel = require('../models/Hotel')

const router =  require('express').Router() 


router.get('/', async(req,res)=>{
    const allHotels= await Hotel.find()
    res.render('all-hotels.ejs',{allHotels:allHotels})
})

router.get('/new',(req,res)=>{
    res.render('create-hotel.ejs')
})


router.post('/', async(req, res)=>{
    try{
            const newHotel = await Hotel.create(req.body)
    res.redirect('/hotels/new')
    }
    catch(err){
        console.log("The create new hotel has error",err)
    }

})

router.get('/:id', async(req, res)=> {
    try{
        const foundHotel = await Hotel.findById(req.params.id)
        res.render('hotel-details.ejs',{foundHotel:foundHotel})
    }
    catch(err){
        console.log("error on get by id", err)
    }
})

router.post('/delete/:id', async (req,res) =>{
    const deletedHotel= await Hotel.findByIdAndDelete(req.params.id)
    res.redirect('/hotels')
})

// becouse we write on form action hotel which is / already so we do not need to write it on 
// router.post('/', async(req, res)=>{ i mean here  router.post('/hotels',

module.exports = router