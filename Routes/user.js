const db = require('../DB/dbconnect');
const bcrypts = require('bcrypt');
const express = require('express');
const route = express.Router();

route.post('/signup', async (req, res) => {
    try {
        const { username, password, state } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        const enpassword = await bcrypts.hash(password, 10);

        const val = [username, enpassword, state];
        const sql = "INSERT INTO tbuser (username, password, state) VALUES (?, ?, ?)";
        db.query(sql, val, (err, result) => {
            if (err) {
                console.error('DB insert error:', err);
                return res.status(500).json({ message: 'Database error' });
            }
            return res.status(201).json({
                message: 'User registered successfully',
                userId: result.insertId
            });
        });

    } catch (error) {
        console.error('Signup error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
});

module.exports = route;