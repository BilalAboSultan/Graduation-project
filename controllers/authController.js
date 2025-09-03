const User = require('../models/User');
require('dotenv').config();

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;



    // تحقق من تطابق البيانات
    const usernameMatch = username === process.env.ADMIN_USERNAME;
    const passwordMatch = password === process.env.PASSWORD;


    if (!usernameMatch || !passwordMatch) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    res.status(200).json({ status: "success", message: "Login successful" });

  } catch (error) {
    console.error('Login error:', error);
    next(error);
  }
};


