const express = require('express')
const orderRoutes = express.Router();

const { protect, adminMidle } = require('../middleware/authMiddleware');
const { placeOrder, getAllOrders, updateOrders, getUserOrders } = require('../controllers/orderController');

orderRoutes.post('/place', protect, placeOrder);
orderRoutes.get('/my-orders', protect, getUserOrders);

// 🔥 FIXED
orderRoutes.get('/find', protect, adminMidle, getAllOrders);
orderRoutes.put('/update-status/:orderId', protect, adminMidle, updateOrders);

module.exports = orderRoutes;