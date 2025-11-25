// Express Config
const express = require('express');

// Middleware
const role = require('../middlewares/role');
const authenticate = require('../middlewares/authenticate');

// Controller
const controller = require('../controllers/behavior.controller');

// Call Router
const router = express.Router();

// All
router.get('/', authenticate, role(['ADMIN' , 'MANAGER' ]), controller.all);

// Create
router.post('/', authenticate, role(['ADMIN' , 'MANAGER']), controller.create);

// Select
router.get('/:id', authenticate, role(['ADMIN' , 'MANAGER']), controller.select);

// Update
router.put('/:id', authenticate, role(['ADMIN' , 'MANAGER']), controller.update);

// Delete
router.delete('/:id', authenticate, role(['ADMIN' , 'MANAGER']), controller.destroy);

// Exporting Routes
module.exports = router;