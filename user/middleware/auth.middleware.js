const jwt = require("jsonwebtoken");
const user=require('../models/user.model');


module.exports.userAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await user.findById(decoded.id);
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: error.message || "Unauthorized" });
  }
};