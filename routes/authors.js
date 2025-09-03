const express = require("express");
const router = express.Router();
const authorController = require('../controllers/authorController');

router.route('/')
    .get(authorController.getAllAuthors)
    .post(authorController.createAuthor);

router.route('/:id')
    .put(authorController.updateAuthor)
    .delete(authorController.deleteAuthor);

module.exports = router;
