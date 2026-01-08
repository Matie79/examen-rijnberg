const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const router = express.Router();

router.post("/login", async (req, res, next) => {
    try {
        const {email, password} = req.body;
        const [rows] = await pool.query('SELECT id, email, password_hash, is_active FROM users WHERE email = ?', [email]
        );
        
        const user = rows[0];
        if (!user || !user.is_active) return res.status(401).json({ error: 'Invalid login' });
        const ok = await bcrypt.compare(password, user.password_hash);
        if (!ok) return  res.status(401).json({ error: 'Invalid login' });

        const token = jwt.sign(
            { id: user.id, role: user.role, name: user.name},
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        // await pool.query(
        //     'INSERT INTO audit_log (user_id, action, entity) VALUES (?, ?, ?)', [user.id, 'LOGIN', 'user']
        // );

        res.json({ token, name: user.name, user: { id: user.id, name: user.name, role: user.role } });
    } catch (err) {
        next(err);
    }   
});

module.exports = router;