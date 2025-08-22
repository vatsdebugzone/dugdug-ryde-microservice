const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware"); // Assuming you have an auth middleware for user authentication
const userController = require("../controllers/user.controller");

// Define routes for user operations
router.post("/register", userController.register);
router.post("/login", userController.login); // Assuming you have a login method in user.controller.js
router.get("/profile", authMiddleware.userAuth, userController.profile); // Assuming you have a getProfile method in user.controller.js
router.get("/logout", userController.logout); // Assuming you have a logout method in user.controller.js
//router.put("/update", userController.updateProfile); // Assuming you have an updateProfile method in user.controller.js
//router.delete("/delete", userController.deleteProfile); // Assuming you have a deleteProfile method in user.controller.js
// Add any other user-related routes here
// Add more routes as needed

module.exports = router;
