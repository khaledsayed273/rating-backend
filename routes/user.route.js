// Express Config
const express = require('express');

// Middleware
const role = require('../middlewares/role');
const authenticate = require('../middlewares/authenticate');

// Controller
const controller = require('../controllers/user.controller');

// Call Router
const router = express.Router();

// All
router.get('/', authenticate, controller.all);

// Create
router.post('/', authenticate, role(['ADMIN', 'MANAGER' , 'HR']), controller.create);

// Login
router.post('/login', controller.login);

// Profile
router.get('/:year/profile', authenticate, controller.profile);

// Select
router.get('/:id/:year', authenticate, controller.select);

// Update
router.put('/:id', authenticate, role(['ADMIN', 'MANAGER', 'HR']), controller.update);

// Change Password
router.patch('/:id/change-password', role(['ADMIN', 'MANAGER', 'HR']), controller.changePassword);

// Delete
router.delete('/:id', authenticate, role(['ADMIN', 'MANAGER', 'HR']), controller.destroy);

// Exporting Routes
module.exports = router;