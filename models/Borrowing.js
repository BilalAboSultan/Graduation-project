const mongoose = require("mongoose");

const borrowingSchema = new mongoose.Schema({
    memberName: { type: String, required: true },
    bookName: { type: String, required: true },
    shelf: { type: String, required: true },
    collectionName: { type: String, required: true },
    requestDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Borrowing", borrowingSchema);