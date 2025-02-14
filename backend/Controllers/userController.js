const userModel = require("../Models/userModel");

// REGISTER
const register = async (req, res) => {
    const { username, password, confirm_password, phone_number } = req.body;

    if (!username || !password || !confirm_password || !phone_number) {
        return res.status(400).json({ error: "Please fill in all information!" });
    }

    if (password !== confirm_password) {
        return res.status(400).json({ error: "Password do not match!"})
    }

    try {
        // check if username is duplicate
        const isUsernameExist = await userModel.findUserByUsername(username);
        if (isUsernameExist) {
            return res.status(400).json({ error: "This username already exists!" });
        }

        // add user to database
        await userModel.createUser(username, password, phone_number);
        res.status(201).json({ message: "Registration Successful!" });
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// LOGIN
const login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Please fill in all information" });
    }

    try {
        // check if user exists
        const user = await userModel.findUserByUsername(username);

        if (!user) {
            return res.status(400).json({ error: "Username is incorrect!" });
        }

        // check password
        if (password !== user.password) {
            return res.status(400).json({ error: "Password is incorrect!" });
        }

        req.session.userID = user.user_id;
        res.status(200).json({ message: "Login Successful!", user });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET CURRENT USER
const getCurrentUser = async (req, res) => {
    const user_id = req.session.userID;

    if (!user_id) {
        return res.status(401).json({ error: "You must be logged in to access this resource!" });
    }

    try {
        const user = await userModel.getUserById(user_id);
        // console.log(user)

        if(!user) {
            return res.status(404).json({ error: "User not found!" });
        }

        delete user.password;

        if (user.user_img && !user.user_img.startsWith("http")) {
            user.user_img = `${req.protocol}://${req.get("host")}${user.user_img}`;
        }
        
        res.status(200).json(user);

    }catch(err) {
        res.status(500).json({ error: "Internal server error!" });
    }
};

// UPDATE USER INFO
const updateUserInfo = async (req, res) => {
    const { username, phone_number, sex } = req.body;
    const user_id = req.session.userID;

    if (!user_id) {
        return res.status(400).json({ error: "You need to be logged in to update your information!" });
    }

    try {
        const user = await userModel.getUserById(user_id);

        if (!user) {
            return res.status(404).json({ error: "User not found!" });
        }

        let user_img = user.user_img;
        if (req.file) {
            user_img = `/uploads/${req.file.filename}`;
        }
        
        const updatedUser = await userModel.updateUser(user_id, {
            username: username,
            phone_number: phone_number,
            sex: sex,
            user_img
        });

        res.status(200).json({ message: "User information updated successfully!", user: updatedUser });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// LOGOUT
const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: "Failed to logout!" });
        }
  
        res.status(200).json({ message: "Logout Successful!" });
    });
};
  

module.exports = {
    register, 
    login, 
    getCurrentUser,
    updateUserInfo, 
    logout
};
