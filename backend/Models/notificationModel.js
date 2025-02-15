const db = require("../db");

// CREATE NEW NOTI
const createNotification = async (postowner_id, message, user) => {
    const user_id = user.user_id
    const user_img = user.user_img
    const query = `INSERT INTO notifications (user_id, message, read_status, created_at, postowner_id, user_img) VALUES (?, ?, ?, ?, ?, ?)`;
    const [result] = await db.execute(query, [user_id, message, 0, new Date(), postowner_id, user_img]);
    return result.insertId;
};


// GET NOTIs OG CURRENT USER
const getNotificationsByUserId = async (user_id) => {
    const query = `SELECT * FROM notifications WHERE postowner_id = ?`;
    const [notis] = await db.execute(query, [user_id]);
    return notis;
};


module.exports = {
    createNotification,
    getNotificationsByUserId
};