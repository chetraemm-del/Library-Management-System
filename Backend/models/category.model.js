const {default: mongoose} = require('mongoose');

const schema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, 'Please provide a category name'],
        unique:true
    },
    note:{
        type:String,
    }
}, {timestamps:true});
const Category = mongoose.model('Category', schema);
module.exports = Category;