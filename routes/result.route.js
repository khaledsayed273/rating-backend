// Express Config
const express = require('express');

// Middleware
const authenticate = require('../middlewares/authenticate');

// Controller
const controller = require('../controllers/result.controller');

// Call Router
const router = express.Router();

// Create
router.post('/', authenticate, controller.create);

// Select
router.get('/:id', authenticate, controller.select);

// Update
router.put('/:id', authenticate, controller.update);

// Delete
router.delete('/:id', authenticate, controller.destroy);

// Exporting Routes
module.exports = router;