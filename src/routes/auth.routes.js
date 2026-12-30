const express = require('express');
const authRouter = express.Router();
const { register, login, logout } = require('../controllers/auth.controller');
const { body } = require('express-validator');
const isLoggedIn = require('../middleware/isLoggedIn.middleware');

// POST /api/auth/register
authRouter.post('/register', [
    body('name', 'Name is required Field, minimum 3 characters name.').isLength({ min: 3 }),
    body('email', 'Email is required Field').isEmail(),
    body('password', 'Password is required Field, minimum 6 characters password.').isLength({ min: 6 }),
], register);

// POST /api/auth/login
authRouter.post('/login', [
    body('email', 'Email is required Field').isEmail(),
    body('password', 'Password is required Field, minimum 6 characters password.').isLength({ min: 6 }),
], login);

// GET BLACKLIST
authRouter.get('/logout', isLoggedIn, logout);

module.exports = authRouter;