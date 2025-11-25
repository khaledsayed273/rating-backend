// Models
const models = require('../models');

// Validator
const Validator = require('fastest-validator');

// All
const all = async (req, res) => {
    // Fetch All Behaviors
    const behaviors = await models.behavior.findAll();
    if (behaviors.length === 0) {
        return res.status(200).json({
            behaviors: [],
            message: 'No Behaviors Found'
        });
    }

    // Return All Behaviors
    return res.status(200).json({
        behaviors,
        message: 'Behaviors Retrieved Successfully'
    });
};

// Create
const create = async (req, res) => {
    // Find Comptancy By ID
    const comptancy = await models.comptancy.findByPk(req?.body?.comptancyId);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + req?.body?.comptancyId
        });
    }

    // New Behavior Data
    const behavior = {
        comptancyId: Number(req?.body?.comptancyId),
        title: req.body.title,
        score: Number(req.body.score),
        note: req.body.note
    };

    // Validation Schema
    const schema = {
        title: { type: 'string', optional: false, min: 1, max: 100 },
        comptancyId: { type: 'number', optional: false, integer: true },
        score: { type: 'number', optional: false }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(behavior, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Save The Behavior
    await models.behavior.create(behavior);
    return res.status(201).json({
        message: 'Behavior Created Successfully'
    });
};

// Select
const select = async (req, res) => {
    // Behavior ID
    const id = req.params.id;

    // Find Behavior By ID
    const behavior = await models.behavior.findByPk(id);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + id
        });
    }

    // Return The Behavior Details
    return res.status(200).json({
        behavior,
        message: 'Behavior Found Successfully'
    });
};

// Update
const update = async (req, res) => {
    // Behavior ID
    const id = req.params.id;

    // Find Behavior By ID
    const behavior = await models.behavior.findByPk(id);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + id
        });
    }

    // Find Comptancy By ID
    const comptancy = await models.comptancy.findByPk(req?.body?.comptancyId);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + req?.body?.comptancyId
        });
    }

    // Prepare The Updated Behavior Data
    const updatedBehavior = {
        comptancyId: Number(req?.body?.comptancyId),
        title: req?.body?.title,
        score: Number(req?.body?.score),
        note: req?.body?.note
    }

    // Validation schema
    const schema = {
        comptancyId: { type: 'number', optional: false, integer: true },
        title: { type: 'string', optional: false, min: 1, max: 100 },
        score: { type: 'number', optional: false }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(updatedBehavior, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Update Behavior In Database
    await models.behavior.update(updatedBehavior, { where: { id } });
    return res.status(200).json({
        message: 'Behavior Updated Successfully'
    });
};

// Delete
const destroy = async (req, res) => {
    // Behavior ID
    const id = req.params.id;

    // Find Behavior By ID
    const behavior = await models.behavior.findByPk(id);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + id
        });
    }

    // Delete The Behavior From The Database
    await models.behavior.destroy({ where: { id } });
    return res.status(200).json({
        message: 'Behavior Deleted Successfully'
    });
};

module.exports = { all, create, select, update, destroy };