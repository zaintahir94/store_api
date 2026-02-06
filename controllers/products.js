const product = require('../models/product.js')

const getAllProductsStatic = async (req, res) => {
    const search = 'a'
    const products = await product.find({price:{$gt: 30}})
    .sort('price')
    .select('name price')
    .limit(10)  
    
    res.status(200).json({ products, nbHits: products.length })
}


const getAllProducts = async (req, res) => {
    const { featured, company, name, sort ,fields, numericFilters} = req.query
    const queryObject = {}

    // the data given by user will be checked by if Condtion and then if we have any so,
    // returned the data into the Specific varaible QUERY.OBJECT 
    // and then we will call the QUERY.OBJECT and the data which is already 
    // in this will be Called Automatically


    // THIS IS FOR FEATURED true-or-false
    if (featured) {
        queryObject.featured = featured === 'true' ? true : false
    }

    // this is for the company 
    if (company) {
        queryObject.company = company
    }

    // this for name
    if (name) {
        queryObject.name = { $regex: name, $options: 'i' }
    }

    console.log(queryObject)

    let result = product.find(queryObject)

    // dort
    if (sort) {
        const sortList = sort.split(',').join(' ')
        result = result.sort(sortList)
    } 
    //fields

    if (fields) {
        const fieldList = fields.split(',').join(' ')
        result = result.select(fieldList)
    } 

if(numericFilters){
    console.log(numericFilters)

    // human -> Mongo
const operatorMap = {
    '>':'$gt',
    '>=': '$gete',
    '<': '$lt',
    '<=': '$lte',
    '=': '$eq'
}
// adding in String
const reGex = /\b(<|>|>=|<=|=)\b/g
// Replacing it
let filters = numericFilters.replace(reGex,(match)=> `-${operatorMap[match]}-`);
// NF can be just apply on these 2 bcs they works in Numbers
const options = ['name', 'price'];
// splitng it and calling back function
filters= filters.split(',').forEach(item => {
    // array destruction and splting it in this given seq or array
    const [field, operation, value] = item.split('-')
// 
    if(options.includes(field)){
        queryObject[field]= {[operation]: Number(value)}
    }
});

}


// panigation 
const page = Number(req.query.page) || 1
const limit = Number(req.query.limit) || 10
const skip = (page - 1)*limit 

result= result.skip(skip).limit(limit)
// 23
// 4  => 7 7 7 2

    const products = await result
    res.status(200).json({ products, nbHits: products.length })
}

module.exports = {

    getAllProducts,
    getAllProductsStatic
}

































