const Publisher = require('../models/Publisher');

exports.getAllPublishers = async (req, res, next) => {
  try {
    const publishers = await Publisher.find();
    res.status(200).json(publishers);
  } catch (error) {
    next(error);
  }
};



exports.createPublisher = async (req, res, next) => {
  try {
    const newPublisher = new Publisher(req.body);
    const savedPublisher = await newPublisher.save();
    res.status(201).json(savedPublisher);
  } catch (error) {
    next(error);
  }
};

exports.updatePublisher = async (req, res, next) => {
  try {
    const updatedPublisher = await Publisher.findByIdAndUpdate(req.params.id, req.body, { new: true });

    res.status(200).json(updatedPublisher);
  } catch (error) {
    next(error);
  }
};

exports.deletePublisher = async (req, res, next) => {
  try {
    await Publisher.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};