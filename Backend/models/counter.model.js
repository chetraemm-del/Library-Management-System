const {default: mongoose} = require('mongoose');

const schema = new mongoose.Schema({
    _id : String,
    sequcene_value : Number
})
const Counter = mongoose.model("counter" , schema)
module.exports = Counter