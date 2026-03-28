const Booking = require('../models/bookingModel');

const createBooking = async(req,res) => {
    try{
        const {id} = req.user;
        const {name,phone,numberOfPeople,date,time,note} = req.body;
        if(!name || !phone || !numberOfPeople || !date || !time){
            return res.status(401).json({message : 'all fields are required'})
        }

        const existBooking = await Booking.findOne({
            date,
            time,
            status : {$ne : "Cancelled"}
        })

        if(existBooking){
            return res.status(400).json({message : 'This time slot is already booked', success : false})
        }

        const booking = await Booking.create({
            user : id,
            name,
            phone,
            numberOfPeople,
            date,
            time,
            note
        })

        return res.status(200).json({message : 'Table booked successfully', success: true})

    }catch(error){
        console.log(error)
        return res.status(500).json({message : 'Internal server error', success : false})
    }
}

const getUsersBooking = async(req,res) => {
    try{
        const {id} =req.user;
        const bookings = await Booking.find({user : id}).sort({createdAt : -1})
        return res.status(200).json({message : 'user booking access', success : true, bookings})
    }catch(error){
        console.log(error)
        return res.status(500).json({message : 'Internal server error', success : false})

    }
}

const getAllBookings = async(req,res) => {
    try{
        const bookings = await Booking.find().populate("user","name email")
        return res.status(200).json({message : 'user booking access', success : true, bookings})

    }catch(error){
        console.log(error)
                return res.status(500).json({message : 'Internal server error', success : false})

    }
}

const updateBookingStatus = async(req,res) => {
    try{    

        const{bookingId} = req.params;
        const{status} = req.body;
        const booking = await Booking.findOne(bookingId)
        if(!booking) return res.status(404).json({message : 'booking not found'})
            booking.status = status;
        await booking.save()
        return res.status(200).json({message : 'booking status updated', booking, success : true})
    }catch(error){
        console.log(error)
        return res.status(500).json({message : 'Internal server error', success : false})

    }
}

module.exports = {createBooking, getUsersBooking, getAllBookings ,updateBookingStatus}