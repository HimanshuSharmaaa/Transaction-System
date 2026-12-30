const accountModel = require('../models/accountModel.model');

const createAccount = async (req, res) => {
    try {
        const AlreadyExists = await accountModel.findOne({userId: req.user._id});
        if(AlreadyExists) return res.status(403).json({ success: false, message: 'User Account Already Exists.' });

        const account = await accountModel.create({ userId: req.user._id });
        return res.status(201).json({ success: true, message: 'Account created Successfully', account });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Error occur in createAccount controller', error });
    }
};

const getAllUserAccount = async (req, res) => {
    try {
        const fetchUserAccounts = await accountModel.findOne({ userId: req.user._id });
        if (!fetchUserAccounts) res.status(404).json({ success: true, message: 'User Account Not Exists Or Deleted.' });

        return res.status(200).json({ success: true, message: 'User All Accounts Fetched Successfully', accounts: fetchUserAccounts });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Error occur in createAccount controller', error });
    }
}

const getUserAccountBalance = async (req, res) => {
    try {
        const userBalance = await req.userAccount.getBalance();
        return res.status(200).json({ success: true, message: 'Account Balance Fetched Successfully.', accounts: req.userAccount, balance: userBalance });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Error occur in getUserAccountBalance controller', error });
    }
};

module.exports = { createAccount, getAllUserAccount, getUserAccountBalance };