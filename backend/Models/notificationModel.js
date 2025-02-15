const db = require("../db");

// CREATE NEW NOTI
const createNotification = async (postOwner_id, message, user_id) => {
    const query = `INSERT INTO notifications (user_id, message, read_status, created_at, postOwner_id) VALUES (?, ?, ?, ?, ?)`;
    const [noti] = await db.execute(query, [user_id, message, 0, new Date(), postOwner_id]);
    return noti.insertId;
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