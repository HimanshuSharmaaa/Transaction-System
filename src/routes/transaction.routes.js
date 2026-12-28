const express = require('express');
const transactionRouter = express.Router();
const isLoggedIn = require('../middleware/isLoggedIn.middleware');
const { createTransaction } = require('../controllers/transaction.controller');

transactionRouter.post('/', isLoggedIn, createTransaction);

module.exports = transactionRouter;