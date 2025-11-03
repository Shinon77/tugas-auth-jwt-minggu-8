const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username dan password tidak boleh kosong",
    });
  }

  try {
    const [existingUsers] = await db.query(
      "SELECT id FROM users WHERE username = ?",
      [username]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Username sudah terdaftar",
      });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const [result] = await db.query(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username, hashedPassword]
    );

    res.status(201).json({
      success: true,
      message: "User berhasil terdaftar",
      data: { id: result.insertId, username: username },
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Terjadi error pada server",
      error: error.message,
    });
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username dan password tidak boleh kosong",
    });
  }

  try {
    const [results] = await db.query(
      "SELECT * FROM users WHERE username = ?",
      [username]
    );

    if (results.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Username atau password salah",
      });
    }

    const user = results[0];

    const isPasswordMatch = bcrypt.compareSync(password, user.password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Username atau password salah",
      });
    }

    const payload = {
      id: user.id,
      username: user.username,
      role: user.role,
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      success: true,
      message: "Login berhasil",
      token: token,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Terjadi error pada server",
      error: error.message,
    });
  }
};