const mongoose = require('mongoose');
const config = require('../config/config.config');

const connectToDb = async () => {
    try {
        const status = await mongoose.connect(config.connection_string, { retryWrites: false });
        if (status) console.log('successfully connected to db.');
    } catch (error) {
        console.log(error);
        process.exit(1)
    }
};

module.exports = connectToDb;