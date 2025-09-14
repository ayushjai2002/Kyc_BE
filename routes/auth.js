const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const User = require('../models/user');


// POST /api/auth/signup
router.post('/signup', async (req, res) => {
try {
const { name, email, password } = req.body;
if (!name || !email || !password) return res.status(400).json({ message: 'Please provide name, email and password' });


let user = await User.findOne({ email });
if (user) return res.status(400).json({ message: 'User already exists' });


const salt = await bcrypt.genSalt(10);
const hashed = await bcrypt.hash(password, salt);


user = new User({ name, email, password: hashed });
await user.save();


const payload = { user: { id: user.id } };
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });


res.json({ token });
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


// POST /api/auth/signin
router.post('/signin', async (req, res) => {
    console.log("signin route reached");
    console.log(req.body);
try {
const { email, password } = req.body;
console.log(req.body);
if (!email || !password) return res.status(400).json({ message: 'Provide email and password' });


const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });


const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });


const payload = { user: { id: user.id } };
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });


res.json({ token });
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


module.exports = router;