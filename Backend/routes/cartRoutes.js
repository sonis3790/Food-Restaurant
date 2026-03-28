const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { addCart, getCart, removeCarts } = require('../controllers/cartController');
const cartRoutes = express.Router();

cartRoutes.post('/add',protect, addCart);
cartRoutes.get('/find', protect, getCart);
cartRoutes.delete('/remove', protect, removeCarts)

module.exports = cartRoutes;
