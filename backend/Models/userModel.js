const db = require("../db");

// GET USER BY ID
const getUserById = async (user_id) => {
    const [user] = await db.query('SELECT * FROM users WHERE user_id = ?', [user_id]);
    return user[0];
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
    const [user] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    return user[0];
};

// UPDATE USER INFO
const updateUser = async (user_id, updateData) => {
    const { username, phone_number, sex, user_img } = updateData;

    if (username) {
        const usernameExists = await findUserByUsername(username);
        if (usernameExists) {
            // console.log(`${username} ${usernameExists}`)
            throw new Error("Username is already!");
        }
    }

    const user = await getUserById(user_id);
    // console.log(user)
    const newUsername = username || user.username;
    const newPhoneNumber = phone_number || user.phone_number;
    const newSex = sex || user.sex;
    const newUserImg = user_img || user.user_img;

    const query = `
        UPDATE users
        SET 
            username = ?,
            phone_number = ?,
            sex = ?,
            user_img = ?
        WHERE user_id = ?
    `;
    // console.log([newUsername, newPhoneNumber, newSex, newUserImg, user_id])
    const [user_info] = await db.execute(query, [newUsername, newPhoneNumber, newSex, newUserImg, user_id]);

    if (user_info.affectedRows === 0) {
        return null;
    }

    return {
        user_id,
        username: newUsername,
        phone_number: newPhoneNumber,
        sex: newSex,
        user_img: newUserImg
    };
};

module.exports = {
    getUserById, 
    createUser, 
    findUserByUsername, 
    updateUser 
};
