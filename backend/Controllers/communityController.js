const communityModel = require("../Models/communityModel");
const userModel = require("../Models/userModel");
const notificationModel = require("../Models/notificationModel");
const fs = require('fs');
const path = require('path');

// CREATE POST
const createPost = async (req, res) => {
    const { content } = req.body;
    const user_id = req.session.userID;

    if (!content) {
        return res.status(400).json({ error: "Content is required to create a post!" });
    }

    try {
        let post_img = req.file ? `/uploads/${req.file.filename}` : null;

        const post = await communityModel.createPostByUser(user_id, content, post_img);
        res.status(200).json({ message: "Post created successfully!", post });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CREATE COMMENT
const createComment = async (req, res) => {
    const post_id = req.params.post_id;
    const { content } = req.body;
    const user_id = req.session.userID;
    const user = await userModel.getUserById(user_id)

    // console.log(typeof user_id)
    // console.log(post_id, content, user_id, user.username)

    if (!post_id || isNaN(post_id) || !content) {
        return res.status(400).json({ error: "Post ID and comment content are required!" });
    }

    try {
        const comment = await communityModel.createCommentByUser(user_id, post_id, content);
        const postOwner = await communityModel.getPostOwner(post_id);

        // console.log(postOwner, user_id)

        if (postOwner && postOwner.user_id !== user_id) {
            const message = `${user.username} comment on your post: ${content}`;
            await notificationModel.createNotification(postOwner.user_id, message, user_id);
        }

        res.status(200).json({ message: "Comment added successfully!", comment });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CREATE LIKE
const createLike = async (req, res) => {
    const post_id = req.params.post_id;
    const user_id = req.session.userID;
    const user = await userModel.getUserById(user_id)

    // console.log(post_id, user_id, user.username)

    if (!post_id) {
        return res.status(400).json({ error: "Post ID is required to like!" });
    }

    try {
        const existingLike = await communityModel.getLikeByUser(user_id, post_id);
        const postOwner = await communityModel.getPostOwner(post_id);

        if (existingLike) {
            await communityModel.removeLikeByUser(user_id, post_id);
            return res.status(200).json({ message: "Like removed successfully!" });
        }

        const like = await communityModel.createLikeByUser(user_id, post_id);

        if (postOwner && postOwner.user_id !== user_id) {
            const message = `${user.username} liked your post!`;
            await notificationModel.createNotification(postOwner.user_id, message, user.user_id);
        }

        res.status(200).json({ message: "Like added successfully!", like });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET POSTs OF CURRENT USER
const getUserPosts = async (req, res) => {
    const user_id = req.session.userID;
    const user = await userModel.getUserById(user_id);

    try {
        const posts = await communityModel.getPostsByUser(user_id);
        
        if (posts.length === 0) {
            return res.status(404).json({ message: "No posts found for this user!" });
        }

        const postByID = await Promise.all(posts.map(async (post) => {
            if (post.image && !post.image.startsWith("http")) {
                post.image = `${req.protocol}://${req.get("host")}${post.image}`;
            }

            return {
                post_id: post.post_id,
                user_id: user_id,
                username: user.username,
                user_img: user.user_img,
                content: post.content,
                post_img: post.post_img,
                created_at: formatRelativeTime(post.created_at),
                like_count: await communityModel.countLike(post.post_id),
                comment_count: await communityModel.countComment(post.post_id),
                status_like: await communityModel.likeStatus(user_id, post.post_id)
            };
        }));

        res.status(200).json({ posts: postByID });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET ALL POSTs
const getAllPosts = async (req, res) => {
    let user_id = req.session.userID;
    if (!user_id) {
        user_id = null;
    }

    try {
        const posts = await communityModel.getAllPosts();
        
        if (posts.length === 0) {
            return res.status(404).json({ message: "No posts found for this user!" });
        }

        const allPosts = await Promise.all(posts.map(async (post) => {
            if (post.post_img && !post.post_img.startsWith("http")) {
                post.post_img = `${req.protocol}://${req.get("host")}${post.post_img}`;
            }

            const ownerPost = await userModel.getUserById(post.user_id);

            if (ownerPost.user_img && !ownerPost.user_img.startsWith("http")) {
                ownerPost.user_img = `${req.protocol}://${req.get("host")}${ownerPost.user_img}`;
            }

            return {
                post_id: post.post_id,
                ownerPost_id: ownerPost.user_id,
                username_owner: ownerPost.username,
                user_img_owner: ownerPost.user_img,
                content: post.content,
                post_img: post.post_img,
                created_at: formatRelativeTime(post.created_at),
                like_count: await communityModel.countLike(post.post_id),
                comment_count: await communityModel.countComment(post.post_id),
                status_like: await communityModel.likeStatus(user_id, post.post_id)
            };
        }));

        res.status(200).json({ posts: allPosts });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET POST BY ID
const getPostDetails = async (req, res) => {
    let user_id = req.session.userID;
    const { post_id } = req.params;
    
    if (!user_id) {
        user_id = null;
    }

    try {
        const post_detail = await communityModel.getPostOwner(post_id);
        // console.log(post_detail)
        
        if (post_detail.length === 0) {
            return res.status(404).json({ message: "No posts found for this post_id!" });
        }

        if (post_detail.image && !post_detail.image.startsWith("http")) {
            post_detail.image = `${req.protocol}://${req.get("host")}${post_detail.image}`;
        }

        const ownerPost = await userModel.getUserById(post_detail.user_id);
        // console.log(ownerPost);

        const postDetails = {
            post_id: post_id,
            ownerPost_id: ownerPost.user_id,
            username_owner: ownerPost.username,
            user_img_owner: ownerPost.user_img,
            content: post_detail.content,
            post_img: post_detail.post_img,
            created_at: formatRelativeTime(post_detail.created_at),
            like_count: await communityModel.countLike(post_detail.post_id),
            comment_count: await communityModel.countComment(post_detail.post_id),
            status_like: await communityModel.likeStatus(user_id, post_detail.post_id)
        };

        res.status(200).json({ post: postDetails });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET COMMENTs OF CURRENT POST
const getCommentOfPost = async (req, res) => {
    const { post_id } = req.params;

    try {
        // console.log(req.params);
        const comments = await communityModel.getPostComments(post_id);
        // console.log(comments);

        if (comments.length === 0) {
            return res.status(404).json({ message: "No comments found for this post!" });
        }

        const allComments = await Promise.all(comments.map(async (comment) => {
            const commentOwner = await userModel.getUserById(comment.user_id);

            if (commentOwner.user_img && !commentOwner.user_img.startsWith("http")) {
                commentOwner.user_img = `${req.protocol}://${req.get("host")}${commentOwner.user_img}`;
            }

            return {
                comment_id: comment.comment_id,
                post_id: post_id,
                user_id: comment.user_id,
                username_owner: commentOwner.username,
                user_img_owner: commentOwner.user_img,
                content: comment.content,
                created_at: formatRelativeTime(comment.created_at)
            };
        }));

        res.status(200).json({ allComments });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET NOTIs OF CURRENT USER
const getUserNotifications = async (req, res) => {
    const user_id = req.session.userID;
    
    if (!user_id) {
        return res.status(401).json({ error: "User not authenticated!" });
    }

    try {
        const notifications = await notificationModel.getNotificationsByUserId(user_id);
        // console.log(notifications);

        if (notifications.length === 0) {
            return res.status(404).json({ message: "No notification for this user!" });
        }

        for (let notification of notifications) {
            const user = await userModel.getUserById(notification.user_id);

            if (user.user_img && !user.user_img.startsWith("http")) {
                user.user_img = `${req.protocol}://${req.get("host")}${user.user_img}`;
            }

            notification.user_img = user.user_img; 
            notification.created_at = formatRelativeTime(notification.created_at);
        }

        res.status(200).json({ notifications });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET LIKEs OF POST
const getLikes = async (req, res) => {
    const { post_id } = req.params;

    try {
        const likes_id = await communityModel.getLikeNotifications(post_id);
        // console.log(likes_id);

        if (likes_id.length === 0) {
            return res.status(404).json({ message: "No likes found for this post." });
        }

        const likes = await Promise.all(likes_id.map(async (like) => {
            const user = await userModel.getUserById(like.user_id);
            return {
                like_id: like.like_id,
                username: user.username
            };
        }));
        
        res.status(200).json({ likes });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CALCULATE DATE
const formatRelativeTime = (createdAt) => {
    const now = new Date();
    const createdDate = new Date(createdAt);

    let diffInSeconds = Math.floor((now - createdDate) / 1000);
    
    if (diffInSeconds < 60) {
        return `${diffInSeconds} วินาทีที่แล้ว`;
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
        return `${diffInMinutes} นาทีที่แล้ว`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
        return `${diffInHours} ชั่วโมงที่แล้ว`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 30) {
        return `${diffInDays} วันที่แล้ว`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
        return `${diffInMonths} เดือนที่แล้ว`;
    }

    const diffInYears = Math.floor(diffInMonths / 12);
    return `${diffInYears} ปีที่แล้ว`;
};

module.exports = {
    createPost, 
    createComment, 
    createLike, 
    getUserPosts, 
    getCommentOfPost,
    getUserNotifications,
    getLikes,
    formatRelativeTime,
    getAllPosts,
    getPostDetails
};