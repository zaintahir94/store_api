// this should be always on top
const dotenv = require('dotenv')
dotenv.config();

// async 
require('express-async-error')

const express = require('express');
const app = express();

// connecting DATABASE
const connectDb = require('./db/connect.js')

// adding routes/ Navigation
const routes = require('./routes/products.js')

const notFoundMiddlewear = require('./middleware/not-found')
const errorHandlerMiddleware = require('./middleware/error-handler')


// middleware
app.use(express.json())

// routes
app.get('/api', (req, res) => {
    res.send('<h1>Store API</h1><a href="api/v1/products">products route</a>')
})

app.use('/api/v1/products', routes)

// error handling 
app.use(errorHandlerMiddleware)
app.use(notFoundMiddlewear)

// CONNECTING DATA BASE
connectDb();

// SERVER IS LISTENING ON Port
const port = 3000;  

app.listen(port, console.log(`Server is listening on port: ${port}....`))


