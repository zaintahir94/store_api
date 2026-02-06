const mongoose = require('mongoose');

// for Data Validation we use Schema

const productSchema = mongoose.Schema({
    name: {
        type: String,
        default: [true, 'prodct name must be provided']
    },
    price: {
        type: Number,
        default: [true, 'product price must be provided']
    },
    featured: {
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        default: 4.5
    },
    createdAt: {
        type: Date,
        default: Date.now()

    },
    company: {
        type: String,
        enum: {
            values: ['ikea', 'liddy', 'caressa', 'marcos'],
            message: '{VALUE} is not supported',

        },
    }
})

module.exports = mongoose.model('Product', productSchema);
