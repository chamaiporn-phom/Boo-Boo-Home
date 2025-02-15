const express = require("express");
const router = express.Router();
const communityController = require("../Controllers/communityController");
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

router.get('/getPostsByUser', communityController.getUserPosts);
router.get('/getAllPosts', communityController.getAllPosts);
router.get('/comments/:post_id', communityController.getPostComments);
router.get('/notifications', communityController.getUserNotifications);
router.get('/likes/:post_id', communityController.getLikes);

router.post('/createPosts', upload.single("post_img"), communityController.createPost);
router.post('/createComments/:post_id', communityController.createComment);
router.post('/createLikes/:post_id', communityController.createLike);

module.exports = router;