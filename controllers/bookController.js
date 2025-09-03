const Book = require('../models/Book');

// الحصول على جميع الكتب
exports.getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    next(error);
  }
};


// إنشاء كتاب جديد
exports.createBook = async (req, res, next) => {
  try {
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (error) {
    next(error);
  }
};

// تحديث كتاب
exports.updateBook = async (req, res, next) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedBook);
  } catch (error) {
    next(error);
  }
};

// حذف كتاب
exports.deleteBook = async (req, res, next) => {
  try {
    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// الحصول على كتاب بـ  isbn
exports.getBookByISBN = async (req, res, next) => {
  try {
    const book = await Book.findOne({ isbn: req.params.isbn });
    res.json(book);
  } catch (error) {
    next(error);
  }
};

