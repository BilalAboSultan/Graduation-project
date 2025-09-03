const mongoose = require("mongoose");

const shelfSchema = new mongoose.Schema({
    name: { type: String, required: true }
});

module.exports = mongoose.model("Shelf", shelfSchema);