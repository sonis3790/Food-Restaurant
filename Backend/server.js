// dotenv connection
require('dotenv').config()
const express = require('express');
const app = express();
const cors = require('cors')
const Port = process.env.PORT;

// database Connection
const connectDb = require('./Config/db')
connectDb();
const cookieParser = require("cookie-parser");
// routing check
const router = require('./routes/userRoutes')
const categoryRoute = require('./routes/categoryRoutes');
const menuRoutes = require('./routes/menuRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const contactRoutes = require('./routes/contactRoutes');

app.use(cors({
    origin : 'http://localhost:5173',
    credentials : true
}))
app.use(express.json())
app.use(cookieParser());


// routes intial for all cases
app.use('/api', router)
app.use('/category', categoryRoute)
app.use('/menu', menuRoutes)
app.use('/cart', cartRoutes)
app.use('/order', orderRoutes)
app.use('/booking', bookingRoutes);
app.use('/contact', contactRoutes)
// browser check
app.get("/",(req,res) => {
    res.end("hello server is runinng to the port")
})
app.listen(Port,() => {
    if(Port){
        console.log(`Server is running at port ${Port}`)
    }else{
        console.log(`Server is not running`)
    }
});