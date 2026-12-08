//require mongoose model in GroceryItem to be able to talk to the db
const GroceryItem = require('../models/GroceryItem')
//A Node.js syntx that allows a JS to share code with other files
//Whatever is assigned to the exports property is the value returned when another file calls require
module.exports = {
    //gets all items from MongoDB 
    //req requests everything the client sends to the browser via req.body/params/query
    //res a method for the server to reply back via res.send/json/render/redirect()
    //async tells browser to wait to render the page until after items from the DB can be retrieved  
    //renders all current items in the list to ejs
    getItem : async (req, res) => {
        //return the all information 
        try {
            //setting shopping list variable to telling the browser to wait for GroceryItems to find all values
            const shoppingList = await GroceryItem.find()
            //once items are found render each item to the index.ejs file
            res.render("index.ejs", { GroceryItems: shoppingList });
        //if there's an error
        } catch (err) {
            //return error status 500
            if (err) return res.status(500).send(err);
        }
    },
    //Create - add new items to the list
    //create an async obj that tells the browser to assign new groceryItem and respond with err message
    createItem: async (req, res) => {
        //assign groceryItem to a new constructure that creates the item and the store
        const groceryItem = new GroceryItem(
            {
                item: req.body.item,
                store: req.body.store
            });
        //async try this before the broswer responds
        try {
            //before doing anything grab the grocery list items and store, what does .save() do?
            await groceryItem.save();
            //console log the grocery list items and store
            console.log(groceryItem)
            //redirect to root page
            res.redirect("/");
        } catch (err) {
            if (err) return res.status(500).send(err);
            res.redirect("/");
        }
    },
  
    getEdit: async (req, res) => {
        const id = req.params.id;
        try {
            const shoppingList = await GroceryItem.find();
            res.render("edit.ejs", { GroceryItems: shoppingList, idTask: id });
        }
         catch (err){
            if (err) return res.status(500).send(err);
        };
    },

    deleteItem: async (req, res) => {
        const id = req.params.id;
        try {
            await GroceryItem.findByIdAndDelete(id);
            res.redirect("/");
        } catch (err) {
            if (err) return res.status(500).send(err);
        }
    },
    
    updateItem: async (req, res) => {
        const id = req.params.id;
        try {
            await GroceryItem.findByIdAndUpdate(
                id,
                {
                    item: req.body.item,
                    store: req.body.store
                }
            );
            res.json("Deleted Item");
        } catch (err) {
            if (err) return res.status(500).send(err);
        }
    },
    purchasedItem: async (req, res) => {
        const id = req.params.id;
        try {
            await GroceryItem.findByIdAndUpdate(
                id,
                {
                    purchased: true,
                }
            );
            res.redirect("/");
        } catch (err) {
            if (err) return res.status(500).send(err);
        }
    }
}