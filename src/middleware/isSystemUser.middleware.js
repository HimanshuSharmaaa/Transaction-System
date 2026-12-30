const jwt = require('jsonwebtoken');
const config = require('../config/config.config');
const userModel = require('../models/userModel.model');

const isSystemUser = async (req, res, next) => {
    try {
        const user = await userModel.findById(user.userId).select('+systemUser');
        if (!user) return res.status(404).json({ success: false, message: 'User Not Found.' });

        if (user.systemUser === false) return res.status(403).json({ success: false, message: 'Access Denied. Only System Users Can Access.' });

        req.user = user;
        next();
    } catch (error) {
        console.error('isSystemUser Middleware Error:', error);

        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError' || error.name === 'NotBeforeError') {
            return res.status(401).json({ success: false, message: 'Invalid Token or Expired Token.' });
        }

        return res.status(500).json({ success: false, message: 'Internal Server Error.' });
    }
};

module.exports = isSystemUser;