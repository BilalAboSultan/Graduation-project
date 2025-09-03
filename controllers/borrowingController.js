const Borrowing = require('../models/Borrowing');

// الحصول على جميع عمليات الإعارة
exports.getAllBorrowings = async (req, res, next) => {
  try {
    const borrowings = await Borrowing.find()

    res.status(200).json(borrowings);
  } catch (error) {
    next(error);
  }
};


// إنشاء عملية إعارة جديدة
exports.createBorrowing = async (req, res, next) => {
  try {
    const savedBorrowing = await newBorrowing.save();
    res.status(201).json(savedBorrowing);
  } catch (error) {
    next(error);
  }
};

// تحديث عملية إعارة
exports.updateBorrowing = async (req, res, next) => {
  try {

    const updatedBorrowing = await Borrowing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedBorrowing);
  } catch (error) {
    next(error);
  }
};

// حذف عملية إعارة
exports.deleteBorrowing = async (req, res, next) => {
  try {
    await Borrowing.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
