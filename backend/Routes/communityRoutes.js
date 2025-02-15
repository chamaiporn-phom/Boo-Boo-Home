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
router.get('/getPostDetails/:post_id', communityController.getPostDetails);
router.get('/getCommentOfPost/:post_id', communityController.getCommentOfPost);
router.get('/notifications', communityController.getUserNotifications);
router.get('/likes/:post_id', communityController.getLikes);

router.post('/createPosts', upload.single("post_img"), communityController.createPost);
router.post('/createComments/:post_id', communityController.createComment);
router.post('/createLikes/:post_id', communityController.createLike);

module.exports = router;