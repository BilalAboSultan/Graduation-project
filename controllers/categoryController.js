const Category = require('../models/Category');

// الحصول على جميع التصنيفات
exports.getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
};


// إنشاء تصنيف جديد
exports.createCategory = async (req, res, next) => {
  try {
    const savedCategory = await newCategory.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    next(error);
  }
};

// تحديث تصنيف
exports.updateCategory = async (req, res, next) => {
  try {

    const updatedCategory = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });

    res.status(200).json(updatedCategory);
  } catch (error) {
    next(error);
  }
};

// حذف تصنيف
exports.deleteCategory = async (req, res, next) => {
  try {
    await Category.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
