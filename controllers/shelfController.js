const Shelf = require('../models/Shelf');

// الحصول على جميع الرفوف
exports.getAllShelves = async (req, res, next) => {
  try {
    const shelves = await Shelf.find();
    res.status(200).json(shelves);
  } catch (error) {
    next(error);
  }
};


// إنشاء رف جديد
exports.createShelf = async (req, res, next) => {
  try {
    const newShelf = new Shelf(req.body);
    const savedShelf = await newShelf.save();
    res.status(201).json(savedShelf);
  } catch (error) {
    next(error);
  }
};

// تحديث رف
exports.updateShelf = async (req, res, next) => {
  try {
    const updatedShelf = await Shelf.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );


    res.status(200).json(updatedShelf);
  } catch (error) {
    next(error);
  }
};

// حذف رف
exports.deleteShelf = async (req, res, next) => {
  try {
    await Shelf.findByIdAndDelete(req.params.id);



    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
