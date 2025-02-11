const express = require("express");
const db = require("./db");
const bcrypt = require("bcrypt");
const app = express();

app.use(express.json());

// RUN SERVER
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


// REGISTER
app.post("/register", async (req, res) => {
  const { username, password, phone_number } = req.body;

  if (!username || !password || !phone_number) {
    return res.status(400).json({ error: "Please fill in all infomation!" });
  }

  try {
    // check if username is dup
    const [userCheck] = await db.execute(
      "SELECT username FROM users WHERE username = ?",
      [username]
    );
    if (userCheck.length > 0) {
      return res.status(400).json({ error: "This username already exists!" });
    }

    // encrypt password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // add user to dataabase
    await db.execute(
      "INSERT INTO users (username, password, phone_number) VALUES (?, ?, ?)",
      [username, hashedPassword, phone_number]
    );

    res.status(201).json({ message: "Registation Successful!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Please fill in all infomation" });
  }

  try {
    // check if this user exists
    const [user] = await db.execute(
      "SELECT * FROM users WHERE username = ?",
      [username]
    );

    if (user.length === 0) {
      return res.status(400).json({ error: "Username is incorrect!" });
    }

    // check password
    const validPassword = await bcrypt.compare(password, user[0].password);
    if (!validPassword) {
      return res.status(400).json({ error: "Password is incorrect!" });
    }

    res.status(200).json({ message: "Login Successful!", user: user[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// USERs INFO
app.get("/users", async (req, res) => {
  try {
    const [users] = await db.execute("SELECT user_id, username, sex, phone_number, user_img FROM users");
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});