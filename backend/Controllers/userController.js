const userModel = require("../Models/userModel");

// REGISTER
const register = async (req, res) => {
    const { username, password, phone_number } = req.body;

    if (!username || !password || !phone_number) {
        return res.status(400).json({ error: "Please fill in all information!" });
    }

    try {
        // check if username is duplicate
        const isUsernameExist = await userModel.checkUsernameExists(username);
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

// GET ALL USERs IN DB
const getUsers = async (req, res) => {
    try {
        const users = await userModel.getAllUsers();
        res.json(users);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET SESSION
const getSession = (req, res) => {
    const user_id = req.session.userID;

    if (!user_id) {
        return res.status(401).json({ error: "You must be logged in to access this resource!" });
    }

    userModel.getUserById(user_id)
        .then(user => {
            if (!user) {
                return res.status(404).json({ error: "User not found!" });
            }
            res.json(user);
        })
        .catch(err => {
            res.status(500).json({ error: "Internal server error!" });
        });
};

// UPLOAD IMAGE
const uploadImage = async (req) => {
    const user_img = req.file;

    if (user_img) {
        try {
            const imgData = fs.readFileSync(path.join(__dirname, 'uploads', user_img.filename));
            return imgData;
        } catch (error) {
            throw new Error("Error reading image file: " + error.message);
        }
    }

    return null;
};

// UPDATE USER INFO
const updateUserInfo = async (req, res) => {
    const { username, phone_number, sex } = req.body;
    const user_id = req.session.userID;

    if (!user_id) {
        return res.status(400).json({ error: "You need to be logged in to update your information!" });
    }

    try {
        const user_img = await uploadImage(req);
        const updatedUser = await userModel.updateUser(user_id, {
            username,
            phone_number,
            sex,
            user_img
        });

        if (!updatedUser) {
            return res.status(404).json({ error: "User not found!" });
        }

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
    getUsers, 
    getSession, 
    uploadImage, 
    updateUserInfo, 
    logout
};
