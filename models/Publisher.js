const mongoose = require("mongoose");

const publisherSchema = new mongoose.Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    email: { type: String, required: true },
    contactNumber: { type:Number, required: true }
});

module.exports = mongoose.model("Publisher", publisherSchema);