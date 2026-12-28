const mongoose = require('mongoose');

const ledgerSchema = new mongoose.Schema({
    account: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        required: [true, 'Account is Required Field.'],
        immutable: true,
        index: true
    },
    amount:{
        type: Number,
        required: [true, 'Amount is required Field'],
        immutable: true
    },
    transaction:{ 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Transaction',
        required:[true, 'Transaction is required Field.'],
        index: true,
        immutable: true
    },
    type: {
        type:String,
        enum: {
            values: ['CREDIT', 'DEBIT'],
            message: "type must be either credit or debit."
        },
        required: [true, 'Type is Required Field'],
        immutable: true
    }
});

function preventModification(){
    throw new Error('Ledger Entries are immutable and cannot be modified or deleted');
};

// Throw Error when the User try to perform below operations on Ledeger Schema.
ledgerSchema.pre('findOneAndUpdate', preventModification);
ledgerSchema.pre('findOneAndDelete', preventModification);
ledgerSchema.pre('findOneAndReplace', preventModification);
ledgerSchema.pre('updateOne', preventModification);
ledgerSchema.pre('deleteOne', preventModification);
ledgerSchema.pre('remove', preventModification);
ledgerSchema.pre('deleteMany', preventModification);
ledgerSchema.pre('updateMany', preventModification);

const ledgerModel = mongoose.model('Ledger', ledgerSchema);
module.exports = ledgerModel; 