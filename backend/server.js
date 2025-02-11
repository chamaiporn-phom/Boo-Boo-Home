const express = require("express");
const db = require("./db");
const bcrypt = require("bcrypt");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const app = express();
const swaggerDocument = YAML.load("./swagger.yaml");

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// RUN SERVER
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/api-docs`);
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

    // add user to dataabase
    await db.execute(
      "INSERT INTO users (username, password, phone_number) VALUES (?, ?, ?)",
      [username, password, phone_number]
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
    if (password !== user[0].password) {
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
    const [users] = await db.execute("SELECT user_id, username, password, sex, phone_number, user_img FROM users");
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});