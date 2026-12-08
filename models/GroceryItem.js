const mongoose = require('mongoose');
const grocerySchema = new mongoose.Schema({
item: {
    type: String,
    required: true
},
store: {
    type: String,
    required: false
},
purchased: {
    type: Boolean,
    default: false
}
})
module.exports = mongoose.model('GroceryItem',grocerySchema,'shoppingList');

//TodoTask changed to GroceryItem
//tasks changed to shoppingList
//title = item
//content = store
//date = purchased