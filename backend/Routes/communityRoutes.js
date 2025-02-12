const express = require("express");
const router = express.Router();
const communityController = require("../Controllers/communityController");
const authMiddleware = require('../authMiddleware');

router.get('/posts', communityController.getUserPosts);
router.get('/comments/:post_id', communityController.getPostComments);
router.get('/notifications', communityController.getUserNotifications);
router.get('/likes/:post_id', communityController.getLikes);

router.post('/createPosts', communityController.createPost);
router.post('/createComments/:post_id', communityController.createComment);
router.post('/createLikes/:post_id', communityController.createLike);

module.exports = router;