const express = require("express");
const router = express.Router();
const userController = require("../Controllers/userController");
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

router.get('/getCurrentUser', userController.getCurrentUser);

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post('/logout', userController.logout);

router.put('/updateUserInfo', upload.single("user_img"), userController.updateUserInfo);

module.exports = router;