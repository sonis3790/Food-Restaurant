const mongoose = require('mongoose');
const db = async() => {
    try {
        const url = await mongoose.connect(process.env.MONGO_URL);
        console.log(`database is connected to ${url.connection.host}`)
    } catch (error) {
        console.log(`database is not connected`)
    }
}

module.exports = db;