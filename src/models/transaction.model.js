const mongoose = require('mongoose');
const transactionSchema = new mongoose.Schema({
    fromAccount:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        required: [true, 'From Account is required Field'],
        index: true
    },
    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        required: [true, 'To Account is required Field'],
        index: true
    },
    amount: {
        type: Number,
        required: [true, 'Amount is required Field'],
        min: [0, 'Transaction Amount cannot be negative.']
    },
    status:{ 
        type: String,
        enum: ['PENDING', 'COMPLETED', 'FAILED', 'REVERSED'],
        default: 'PENDING'
    },
    idempotencyKey: {
        type: String,
        required: [true, 'idempotencyKey is Required Field.'],
        index: true,
        unique: true
    }
});

const transactionModel = mongoose.model('Transaction', transactionSchema);
module.exports = transactionModel;