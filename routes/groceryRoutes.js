//
const express = require('express')
const router = express.Router()
const groceryController  = require('../controllers/groceryController')

//GET request for the homepage
router.get('/', groceryController.getItem)
//GET request to render the edit page
router.get('/edit/:id', groceryController.getEdit)

//POST request for adding a new items
router.post('/', groceryController.createItem)
//POST request for editing item 
router.post('/edit/:id', groceryController.updateItem)

// PUT request updates status via fetch
router.put('/purchased/:id', groceryController.purchasedItem)

//DELETE request deleting items
router.delete('/remove/:id', groceryController.deleteItem)


module.exports = router

//homeController = groceryController
//getIndex = getItem
//createTask = createItem
//getEdit = getEdit
//updateTask = updateItem
//deleteTask = deleteItem