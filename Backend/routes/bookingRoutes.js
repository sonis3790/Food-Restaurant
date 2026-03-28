const express = require('express');
const { protect, adminMidle } = require('../middleware/authMiddleware');
const { createBooking, getUsersBooking, updateBookingStatus, getAllBookings } = require('../controllers/bookingController');
const bookingRoutes = express.Router();

bookingRoutes.post('/create',protect, createBooking);
bookingRoutes.get('/my-booking', protect, getUsersBooking);
bookingRoutes.get('/bookings', protect, adminMidle,getAllBookings );
bookingRoutes.put('/update-status/:orderId', protect, adminMidle, updateBookingStatus)

module.exports = bookingRoutes;
