const express = require('express');
const {register, login, adminLogin, adminDashboard, isAuth, logoutUser }= require('../controllers/userController');
const router = express.Router()

const {protect, adminMidle}= require('../middleware/authMiddleware')

router.post('/user', register)
router.post('/login', login)
router.post('/admin/login', adminLogin);
router.post('/logout', logoutUser)
router.post('/admin',protect, adminMidle, adminDashboard)
router.get('/is-auth', protect, isAuth)

module.exports = router;