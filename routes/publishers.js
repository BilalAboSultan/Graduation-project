const express = require("express");
const router = express.Router();
const publisherController = require('../controllers/publisherController');

router.route('/')
    .get(publisherController.getAllPublishers)
    .post(publisherController.createPublisher);

router.route('/:id')
    .put(publisherController.updatePublisher)
    .delete(publisherController.deletePublisher);

module.exports = router;
