const express = require("express");
const router = express.Router();
const userController = require("../Controllers/userController");
const authMiddleware = require('../authMiddleware');

router.get("/users", userController.getUsers);
router.get('/session', userController.getSession);

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post('/logout', userController.logout);

router.put('/userProfile', userController.updateUserInfo);

module.exports = router;
