const db = require("../db");

// GET USER BY ID
const getUserById = async (user_id) => {
    try {
        const [result] = await db.query('SELECT * FROM users WHERE user_id = ?', [user_id]);

        if (result.length === 0) {
            return null;
        }

        return result[0];
    } catch (error) {
        throw new Error(`Error retrieving user: ${error.message}`);
    }
};

// CHECK IF THE USERNAME ALREADY EXISTS
const checkUsernameExists = async (username) => {
    try {
        const result = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        console.log(`Checking if username exists: ${result.username}`);
        console.log('Result from DB:', result);
        return result[0].length > 0; 
    } catch (error) {
        throw new Error(`Error checking username: ${error.message}`);
    }
};

// CREATE NEW USER
const createUser = async (username, password, phone_number) => {
    await db.execute(
        "INSERT INTO users (username, password, phone_number) VALUES (?, ?, ?)",
        [username, password, phone_number]
    );
};

// FIND USER BY USERNAME
const findUserByUsername = async (username) => {
    const [user] = await db.execute("SELECT * FROM users WHERE username = ?", [username]);
    return user[0];
};

// GET ALL USERs
const getAllUsers = async () => {
    const [users] = await db.execute("SELECT user_id, username, password, phone_number, user_img FROM users");
    return users;
};

// UPDATE USER INFO
const updateUser = async (user_id, updateData) => {
    try {
        const { username, phone_number, sex, user_img } = updateData;

        if (username) {
            const usernameExists = await checkUsernameExists(username);
            if (usernameExists) {
                console.log(`${username} ${usernameExists}`)
                throw new Error("Username is already!");
            }
        }

        const query = `
            UPDATE users
            SET 
                username = IFNULL(?, username),
                phone_number = IFNULL(?, phone_number),
                sex = IFNULL(?, sex),
                user_img = IFNULL(?, user_img)
            WHERE user_id = ?
        `;
        
        const [rows] = await db.execute(query, [username, phone_number, sex, user_img, user_id]);

        if (rows.affectedRows === 0) {
            return null;
        }

        return {
            user_id,
            username,
            phone_number,
            sex,
            user_img
        };
    } catch (error) {
        throw new Error("Error updating user: " + error.message);
    }
};

module.exports = {
    getUserById, 
    checkUsernameExists, 
    createUser, 
    findUserByUsername, 
    getAllUsers, 
    updateUser 
};
