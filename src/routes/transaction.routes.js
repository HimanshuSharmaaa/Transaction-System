const express = require('express');
const transactionRouter = express.Router();
const isLoggedIn = require('../middleware/isLoggedIn.middleware');
const isSystemUser = require('../middleware/isSystemUser.middleware');
const { createTransaction, createInitialFundTransaction } = require('../controllers/transaction.controller');

// createTransaction route
transactionRouter.post('/create', isLoggedIn, createTransaction);

// createTransaction route
transactionRouter.post('/initial-fund', isLoggedIn, isSystemUser, createInitialFundTransaction);

module.exports = transactionRouter;