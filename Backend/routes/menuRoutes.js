const express = require('express')
const upload = require('../middleware/multer')
const menuRoutes = express.Router();

const {protect, adminMidle}= require('../middleware/authMiddleware');
const { addMenuItem, getAllMenuItem, updatemenuItems, deletemenuItems } = require('../controllers/menuController');

menuRoutes.post('/add', protect, adminMidle, upload.single('image'), addMenuItem)
menuRoutes.get('/find', getAllMenuItem);
menuRoutes.put('/update/:id', protect, adminMidle, upload.single('image'),updatemenuItems);
menuRoutes.delete('/delete/:id', protect, adminMidle, deletemenuItems)

module.exports = menuRoutes;
