const { default: mongoose } = require('mongoose');

const schema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a book title'],
    },

    author: {
        type: String,
        required: [true, 'Please provide an author'],
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Please provide a category'],
    },

    isbn: {
        type: String,
        required: [true, 'Please provide ISBN status'],
    },

    description: {
        type: String,
        required: [true, 'Please provide a description'],
    },

    imageUrl: {
    type: String,
    required: [true, 'Please provide an image URL']
},
imagePublicId: {
    type: String,
    default: null
},

    stock: {
        type: Number,
        required: [true, 'Please provide the stock'],
    },
}, { timestamps: true });

const Book = mongoose.model('Book', schema);

module.exports = Book;