require('dotenv').config()
const mongoose = require('mongoose');
const connectDb = require('./db/connect.js');
const product = require('./models/product.js');
const productJson = require('./products.json');


const start = async () => {
    try {
        
        // CONNECTING WITH DB TO ADD THE DATA DYNAMICALLY
        await connectDb(process.env.MONGO_URI)
        await product.deleteMany()
        await product.create(productJson)
        console.log('Success!!!!!')
    } catch (error) {
        console.log(error)
    }
}
start()



