const mongoose = require('mongoose');
const { validationResult } = require('express-validator');
const accountModel = require('../models/accountModel.model');
const transactionModel = require('../models/transaction.model');
const ledgerModel = require('../models/ledgerModel.model');
const { sendTransactionEmail, sendTransactionFailureEmail } = require('../service/email.service');

const createTransaction = async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) return res.status(400).json({ success: false, message: 'Invalid Input Format or Incomplete data.', error: error.array() });

    try {
        // 1. validate request
        const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

        const fromAccountExists = await accountModel.findOne({ _id: fromAccount });
        if (!fromAccountExists) return res.status(404).json({ success: false, message: 'Invalid from Account.' });

        const toAccountExists = await accountModel.findOne({ _id: toAccount });
        if (!toAccountExists) return res.status(404).json({ success: false, message: 'Invalid To Account.' });


        // 2. validate idempotencykey
        const isTransactionAlreadyExists = await transactionModel.findOne({ idempotencyKey });

        if (isTransactionAlreadyExists) {
            if (isTransactionAlreadyExists.status === 'COMPLETED') return res.status(200).json({ success: true, message: 'transaction successful.', transaction: isTransactionAlreadyExists });

            if (isTransactionAlreadyExists.status === 'PENDING') return res.status(200).json({ success: true, message: 'transaction still in processing.' });

            if (isTransactionAlreadyExists.status === 'FAILED') return res.status(500).json({ success: true, message: 'transaction failed, please retry.' });

            if (isTransactionAlreadyExists.status === 'REVERSED') return res.status(500).json({ success: true, message: 'transaction reversed, please retry.' });
        }

        // 3. check the account status.
        if (fromAccountExists.status !== 'ACTIVE') return res.status(404).json({ success: false, message: 'Cannot perform transaction. from account is frozen or closed' });

        if (toAccountExists.status !== 'ACTIVE') return res.status(404).json({ success: false, message: 'Cannot perform transaction. to account is frozen or closed' });

        // 4. derived the balance of the sender(from) account.
        const balance = await transactionModel.getBalance();
        if (balance < amount) return res.status(400).json({ success: false, message: `Insufficient Balance. current balance is ${balance} and requested amount is ${amount}` });

        // 5. create Transaction(PENDING) All are completed and no one can complete by session.
        const session = await mongoose.startSession();
        session.startTransaction();

        const transaction = await transactionModel.create({ fromAccount, toAccount, amount, idempotencyKey }, { session });

        const creditLedgerEntry = await ledgerModel.create({
            account: toAccount, amount, transaction: transaction._id, type: 'CREDIT'
        }, { session });

        const debitLedgerEntry = await ledgerModel.create({
            account: fromAccount, amount, transaction: transaction._id, type: 'DEBIT'
        }, { session });

        // Complete Transaction
        transaction.status = 'COMPLETED';
        await transaction.save({ session });

        // Commit Session & End session
        await session.commitTransaction();
        session.endSession();

        await sendTransactionEmail(req.user.email, req.user.name, amount, toAccount);
        return res.status(201).json({ success: true, message: 'Transaction complted successully.', transaction });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Internal Server error.', error });
    }
}

module.exports = { createTransaction };