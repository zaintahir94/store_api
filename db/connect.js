const mongoose = require('mongoose')

const connectionString = process.env.MONGO_URI;

const connectDb = async() => {
   mongoose.connect(connectionString, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false,
    useUnifiedTopology: true,
  }).then(()=>{
console.log('Connected ')
  }).catch((error)=>{
console.log(error)
  })
}

module.exports = connectDb;
