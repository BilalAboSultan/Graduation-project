const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
require('dotenv').config();

const app = express();

// Serve static files from the Front-end directory
app.use(express.static(path.join(__dirname, 'Front-end')));

// Enable CORS for all routes
app.use(cors());

// Parse JSON bodies
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
    tls: true,
    tlsCertificateKeyFile: process.env.USER_CERTIFICATE_PATH,
    serverSelectionTimeoutMS: 5000
})
    .then(() => {
        console.log("Connected to MongoDB using X.509");

    })
    .catch(err => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/login", require("./routes/auth"));
app.use("/api/members", require("./routes/members"));
app.use("/api/authors", require("./routes/authors"));
app.use("/api/books", require("./routes/books"));
app.use("/api/categories", require("./routes/categories"));
app.use("/api/borrowings", require("./routes/borrowings"));
app.use("/api/publishers", require("./routes/publishers"));
app.use("/api/shelves", require("./routes/shelves"));

// Start the server

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
