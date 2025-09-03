const express = require("express");
const router = express.Router();
const shelfController = require('../controllers/shelfController');

router.route('/')
    .get(shelfController.getAllShelves)
    .post(shelfController.createShelf);

router.route('/:id')
    .put(shelfController.updateShelf)
    .delete(shelfController.deleteShelf);

module.exports = router;
