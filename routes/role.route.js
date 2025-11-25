// Express Config
const express = require('express');

// Middleware
const role = require('../middlewares/role');
const authenticate = require('../middlewares/authenticate');

// Controller
const controller = require('../controllers/role.controller');

// Call Router
const router = express.Router();

// All
router.get('/', controller.all);

// Create
router.post('/', authenticate, role(['ADMIN']), controller.create);

// Select
router.get('/:id', authenticate, role(['ADMIN']), controller.select);

// Update
router.put('/:id', authenticate, role(['ADMIN']), controller.update);

// Delete
router.delete('/:id', authenticate, role(['ADMIN']), controller.destroy);

// All Users
router.get('/:id/users', authenticate, controller.allUsers);

// Exporting Routes
module.exports = router;