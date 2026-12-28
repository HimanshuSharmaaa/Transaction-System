const accountModel = require('../models/accountModel.model');


const createAccount = async (req, res) => {
    try {
        const account = await accountModel.create({ userId: req.user._id });
        return res.status(201).json({ success: true, message: 'Account created Successfully', account });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Error occur in createAccount controller', error });
    }
};


module.exports = { createAccount };