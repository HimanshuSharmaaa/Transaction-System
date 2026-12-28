const userModel = require('../models/userModel.model');
const config = require('../config/config.config');
const jwt = require('jsonwebtoken');

const isLoggedIn = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(401).json({ success: false, message: 'Login to create an account' });

        const decoded = jwt.verify(token, config.jwt_secret);
        if (!decoded) return res.status(401).json({ success: false, message: 'Invalid or Expired token.' });

        const user = await userModel.findById(decoded.userId).select('-password');
        if (!user) return res.status(404).json({ success: false, message: 'User Not Found' });

        req.user = user;
        next();
    } catch (error) {
        console.log(error);
    }
}

module.exports = isLoggedIn;