
const express = require('express');
const {sendContact} = require('../controllers/contactController')
const contactRoutes = express.Router();
contactRoutes.post("/send", sendContact);

module.exports = contactRoutes;