const jwt = require('jsonwebtoken');
const config = require('../config/config.config');
const userModel = require('../models/userModel.model');
const tokenBlackListModel = require('../models/blackList.model');

const isLoggedIn = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(401).json({ success: false, message: 'Login First to create an account or Logout' });

        const isExpiredToken = await tokenBlackListModel.findOne({ token });
        if(isExpiredToken) return res.status(401).json({ success: false, message: 'Expired Token.' });

        const decoded = jwt.verify(token, config.jwt_secret);
        if (!decoded) return res.status(401).json({ success: false, message: 'Invalid Token.' });

        const user = await userModel.findById(decoded.userId).select('-password');
        if (!user) return res.status(404).json({ success: false, message: 'User Not Found' });

        req.token = token;
        req.user = user;
        next();
    } catch (error) {
        console.log(error);
    }
}

module.exports = isLoggedIn;