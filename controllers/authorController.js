const Author = require('../models/Author');

// الحصول على جميع المؤلفين
exports.getAllAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find();
    res.status(200).json(authors);
  } catch (error) {
    next(error);
  }
};



// إنشاء مؤلف جديد
exports.createAuthor = async (req, res, next) => {
  try {
    const author = await Author.create(req.body);
    res.status(201).json(savedAuthor);
  } catch (error) {
    next(error);
  }
};

// تحديث مؤلف
exports.updateAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );



    res.status(200).json(updatedAuthor);
  } catch (error) {
    next(error);
  }
};

// حذف مؤلف
exports.deleteAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByIdAndDelete(req.params.id);


    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
