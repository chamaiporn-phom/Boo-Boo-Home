const db = require("../db");

// CREATE NEW POST
const createPostByUser = async (user_id, content, post_img) => {
    const query = `INSERT INTO posts (user_id, content, post_img, created_at) VALUES (?, ?, ?, ?)`;
    const [posts] = await db.execute(query, [user_id, content, post_img || null, new Date()]);
    return posts.insertId;
};

// GET POST OWNER
const getPostOwner = async (post_id) => {
    const query = `SELECT * FROM posts WHERE post_id = ?`;
    const [postOwner] = await db.execute(query, [post_id]);
    return postOwner[0];
};

// CREATE NEW COMMENT
const createCommentByUser = async (user_id, post_id, content) => {
    // console.log(user_id, post_id, content);
    const query = `INSERT INTO comments (post_id, user_id, content, created_at) VALUES (?, ?, ?, ?)`;
    const [comment] = await db.execute(query, [post_id, user_id, content, new Date()]);
    return comment.insertId;
};

// CREATE NEW LIKE
const createLikeByUser = async (user_id, post_id) => {
    const query = `INSERT INTO likes (post_id, user_id, created_at) VALUES (?, ?, ?)`;
    const [like] = await db.execute(query, [post_id, user_id, new Date(), ]);
    return like.insertId;
};

// GET POSTs OF CURRENT USER
const getPostsByUser = async (user_id) => {
    const query = `SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC`;
    const [posts] = await db.execute(query, [user_id]);
    return posts;
};

// GET ALL POSTs
const getAllPosts = async () => {
    const query = `SELECT * FROM posts ORDER BY created_at DESC`;
    const [posts] = await db.execute(query);
    return posts;
};

// GET POST BY ID
const getPostById = async (user_id, post_id) => {
    const query = `SELECT * FROM posts WHERE post_id = ? AND user_id = ? ORDER BY created_at DESC`;
    const [posts] = await db.execute(query, [post_id, user_id]);
    return posts;
};

// GET COMMENTs OF CURRENT POST
const getPostComments = async (post_id) => {
    const query = `SELECT * FROM comments WHERE post_id = ?`;
    const [comments] = await db.execute(query, [post_id]);
    return comments;
};

// GET LIKEs OF POST
const getLikeNotifications = async (post_id) => {
    const query = `SELECT user_id FROM likes WHERE post_id = ?`;
    const [likes] = await db.execute(query, [post_id]);
    return likes;
};

// CHECK LIKE TOGGLE
const getLikeByUser = async (user_id, post_id) => {
    const query = `SELECT * FROM likes WHERE user_id = ? AND post_id = ?`;
    const [like] = await db.execute(query, [user_id, post_id]);
    return like.length > 0 ? like[0] : null;
};

// DISLIKE
const removeLikeByUser = async (user_id, post_id) => {
    const query = `DELETE FROM likes WHERE user_id = ? AND post_id = ?`;
    await db.execute(query, [user_id, post_id]);
};

const countLike = async (post_id) => {
    const [likeRows] = await db.execute("SELECT COUNT(*) AS like_count FROM likes WHERE post_id = ?", [post_id]);
    const like_count = likeRows[0] ? likeRows[0].like_count : 0;
    return like_count;
}

const countComment = async (post_id) => {
    const [commentRows] = await db.execute("SELECT COUNT(*) AS comment_count FROM comments WHERE post_id = ?", [post_id]);
    const comment_count = commentRows[0] ? commentRows[0].comment_count : 0;
    return comment_count;
}

const likeStatus = async (user_id, post_id) => {
    const [likeStatusRows] = await db.execute("SELECT 1 FROM likes WHERE post_id = ? AND user_id = ?", [post_id, user_id]);
    const status_like = likeStatusRows.length > 0 ? 1 : 0;
    return status_like;
}

module.exports = {
    createPostByUser, 
    createCommentByUser, 
    createLikeByUser, 
    getPostOwner, 
    getPostsByUser, 
    getPostComments,
    getLikeNotifications,
    getLikeByUser,
    removeLikeByUser,
    countLike,
    countComment,
    likeStatus,
    getAllPosts,
    getPostById
};