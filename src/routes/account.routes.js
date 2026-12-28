const express = require('express');
const accountRouter = express.Router();
const isLoggedIn = require('../middleware/isLoggedIn.middleware');
const { createAccount } = require('../controllers/account.controller');

accountRouter.post('/createAccount', isLoggedIn, createAccount);

module.exports = accountRouter;