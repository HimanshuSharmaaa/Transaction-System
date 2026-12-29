const express = require('express');
const accountRouter = express.Router();
const isLoggedIn = require('../middleware/isLoggedIn.middleware');
const { createAccount, getAllUserAccount, getUserAccountBalance } = require('../controllers/account.controller');
const validateAccountUser = require('../middleware/validateAccountUser.middleware');

accountRouter.post('/createAccount', isLoggedIn, createAccount);
accountRouter.get('/getAllUserAccount', isLoggedIn, getAllUserAccount);
accountRouter.get('/getUserAccountBalance/:accountId', isLoggedIn, validateAccountUser, getUserAccountBalance);

module.exports = accountRouter;