const express = require('express')
const upload = require('../middleware/multer')
const categoryRoutes = express.Router();

const {protect, adminMidle}= require('../middleware/authMiddleware');
const { addCategory, getAllCategories, updateCategories, deleteCategories } = require('../controllers/categoryController');

categoryRoutes.post('/add',protect, adminMidle, upload.single('image'), addCategory)
categoryRoutes.get('/find', getAllCategories)
categoryRoutes.put('/update/:id', protect, adminMidle, upload.single('image'), updateCategories)
categoryRoutes.delete('/delete/:id', protect, adminMidle, deleteCategories)

module.exports = categoryRoutes;
