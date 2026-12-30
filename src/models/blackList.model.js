const mongoose = require('mongoose');

const tokenBlackListSchema = new mongoose.Schema({
    token: {
        type: String,
        unique: [true, 'Token Must be unique in nature'],
        required: [true, 'Token is a required field']
    }
}, {
    timestamps: true
});

tokenBlackListSchema.index({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 1 });

const tokenBlackListModel = mongoose.model('Token Black List', tokenBlackListSchema);
module.exports = tokenBlackListModel;