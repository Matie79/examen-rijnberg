// src/routes/auth.routes.js
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../db");

const router = express.Router();

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const [rows] = await pool.query(
      `SELECT u.id, u.naam, u.email, u.password_hash, u.is_active,
              r.name AS role
       FROM users u
       JOIN roles r ON r.id = u.role_id
       WHERE u.email = ?`,
      [email]
    );

    const user = rows[0];
    if (!user || user.is_active === 0) {
      return res.status(401).json({ error: "Invalid login" });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Invalid login" });

    // Zet role (naam) in de token
    const token = jwt.sign(
      { id: user.id, role: user.role, name: user.naam },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({
      token,
      user: { id: user.id, name: user.naam, role: user.role }
    });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
