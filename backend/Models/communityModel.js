const db = require("../db");

// CREATE NEW POST
const createPostByUser = async (user_id, content, post_img) => {
    const query = `INSERT INTO posts (user_id, content, post_img, created_at) VALUES (?, ?, ?, ?)`;
    const [result] = await db.execute(query, [user_id, content, post_img || null, new Date()]);
    return result.insertId;
};

// GET POST OWNER
const getPostOwner = async (post_id) => {
    const query = `SELECT user_id FROM posts WHERE post_id = ?`;
    const [rows] = await db.execute(query, [post_id]);
    return rows[0];
};

// CREATE NEW COMMENT
const createCommentByUser = async (user_id, post_id, content) => {
    const query = `INSERT INTO comments (post_id, user_id, content, created_at) VALUES (?, ?, ?, ?)`;
    const [result] = await db.execute(query, [post_id, user_id, content, new Date()]);
    return result.insertId;
};

// CREATE NEW LIKE
const createLikeByUser = async (user_id, post_id, username) => {
    const query = `INSERT INTO likes (post_id, user_id, created_at, username) VALUES (?, ?, ?, ?)`;
    const [result] = await db.execute(query, [post_id, user_id, new Date(), username]);
    return result.insertId;
};

// GET POSTs OF CURRENT USER
const getPostsByUser = async (user_id) => {
    const query = `SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC`;
    const [rows] = await db.execute(query, [user_id]);
    return rows;
};

// GET COMMENTs OF CURRENT POST
const getPostComments = async (post_id) => {
    const query = `SELECT * FROM comments WHERE post_id = ?`;
    const [rows] = await db.execute(query, [post_id]);
    return rows;
};

// GET LIKEs OF POST
const getLikeNotifications = async (post_id) => {
    const query = `SELECT username FROM likes WHERE post_id = ?`;
    const [rows] = await db.execute(query, [post_id]);
    return rows;
};

// CHECK LIKE TOGGLE
const getLikeByUser = async (user_id, post_id) => {
    const query = `SELECT * FROM likes WHERE user_id = ? AND post_id = ?`;
    const [rows] = await db.execute(query, [user_id, post_id]);
    return rows.length > 0 ? rows[0] : null;
};

// DISLIKE
const removeLikeByUser = async (user_id, post_id) => {
    const query = `DELETE FROM likes WHERE user_id = ? AND post_id = ?`;
    await db.execute(query, [user_id, post_id]);
};


module.exports = {
    createPostByUser, 
    createCommentByUser, 
    createLikeByUser, 
    getPostOwner, 
    getPostsByUser, 
    getPostComments,
    getLikeNotifications,
    getLikeByUser,
    removeLikeByUser
};