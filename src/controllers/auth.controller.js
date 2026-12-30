const { validationResult } = require('express-validator');
const userModel = require('../models/userModel.model');
const config = require('../config/config.config');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendRegistrationEmail } = require('../service/email.service');
const { html, subject, text } = require('../utils/getEmailInfo');
const tokenBlackListModel = require('../models/blackList.model');

// user register controller --> api/auth/register
const register = async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) return res.status(400).json({ success: false, message: 'Invalid Input', error: error.array() });

    try {
        const { name, email, password } = req.body;
        const AlreadyExists = await userModel.findOne({ email });
        if (AlreadyExists) return res.status(422).json({ success: false, message: 'User With Email Already Exists.' });

        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const newUser = await userModel.create({ name, email, password: hashedPassword });
        const token = jwt.sign({ userId: newUser._id }, config.jwt_secret, { expiresIn: '3d' });
        res.cookie('token', token);

        const htmlTemplate = html(newUser);
        const textTemplate = text(newUser);

        const emailSent = await sendRegistrationEmail(email, subject, htmlTemplate, textTemplate);
        if (!emailSent) console.log('Email not Send to the user');

        return res.status(201).json({ success: true, message: 'user created successfully.', user: { id: newUser._id, name: newUser.name, email: newUser.email }, token });
    } catch (error) {
        console.log('Error Occur in regiater user controller', error);
        return res.status(500).json({ success: true, message: 'Internal server error.', error });
    }
};

// user login controller --> api/auth/login
const login = async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) return res.status(400).json({ success: false, message: 'Invalid Input', error: error.array() });

    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) return res.status(404).json({ success: false, message: 'Invalid Email Address or User Not Exists.' });

        const matchPassword = await bcryptjs.compare(password, user.password);
        if (!matchPassword) return res.status(401).json({ success: false, message: 'Invalid Password.' });

        const token = jwt.sign({ userId: user._id }, config.jwt_secret, { expiresIn: '3d' });
        res.cookie('token', token);
        return res.status(200).json({ success: true, message: 'user login successfully.', user: { id: user._id, name: user.name, email: user.email }, token });
    } catch (error) {
        console.log('Error Occur in login user controller', error);
        return res.status(500).json({ success: false, message: 'Internal server error.', error });
    }
};

const logout = async (req, res) => {
    try {
        const blackList = await tokenBlackListModel.create({ token: req.token });

        await res.clearCookie('token');
        return res.status(200).json({ success: true, message: 'User Logout successfully.' });
    } catch (error) {
        console.log('Error Occur in login user controller', error);
        return res.status(500).json({ success: false, message: 'Internal server error.', error });
    }
}

module.exports = { register, login, logout };