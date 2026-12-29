const mongoose = require("mongoose");
const accountModel = require("../models/accountModel.model");

const validateAccountUser = async (req, res, next) => {
    try {
        const { accountId } = req.params;
        if (!accountId) return res.status(400).json({ success: false, message: "Account ID is Missing." });

        if (!mongoose.Types.ObjectId.isValid(accountId)) return res.status(400).json({ success: false, message: "Invalid Account ID Format." });

        const userAccount = await accountModel.findOne({ _id: accountId, userId: req.user._id });
        if (!userAccount) return res.status(401).json({ success: false, message: "Unauthorized Access. Not Allowed." });

        req.userAccount = userAccount;
        next();
    } catch (error) {
        console.error("Account validation error:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error." });
    }
};

module.exports = validateAccountUser;