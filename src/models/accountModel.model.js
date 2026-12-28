const mongoose = require('mongoose');
const ledgerModel = require('./ledgerModel.model');

const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, 'user is Required Field'],
        index: true
    },
    status: {
        type: String,
        enum: ['ACTIVE', 'FROZEN', 'CLOSED'],
        message: 'Status must be either Active, Frozen and Closed',
        default: 'Active'
    },
    currency: {
        type: String,
        required: [true, 'Currency is Required Field'],
        default: "INR"
    }
}, {
    timestamps: true
});

accountSchema.index({ user: 1, status: 1 });

accountSchema.methods.getBalance = async function () {
    const balanceData = ledgerModel.aggregate([
        { $match: { account: this._id } },
        {
            $group: {
                _id: null,
                totalDebit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "DEBIT"] },
                            "$amount",
                            0
                        ]
                    }
                },
                totalCredit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "CREDIT"] },
                            "$amount",
                            0
                        ]
                    }
                }
            }
        }, {
            $project: {
                _id: 0,
                balance: { $subtract: ["$totalCredit", "$totalDebit"] }
            }
        }
    ]);

    // New Account
    if (balanceData.length === 0) return 0;
    return balanceData[0].balance;
}

const accountModel = mongoose.model('Account', accountSchema);
module.exports = accountModel;