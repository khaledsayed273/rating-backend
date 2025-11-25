// Models
const models = require('../models');

// Validator
const Validator = require('fastest-validator');

// All
const all = async (req, res) => {
    // Behavior ID
    const id = req.params.id;

    // Fetch All Scores By Behavior ID
    const scores = await models.score.findAll({ where: { behaviorId: id } });
    if (scores.length === 0) {
        return res.status(200).json({
            scores: [],
            message: 'No Scores Found'
        });
    }

    // Return All Scores
    return res.status(200).json({
        scores,
        message: 'Scores Retrieved Successfully'
    });
};

// Create
const create = async (req, res) => {
    // Find Behavior By ID
    const behavior = await models.behavior.findByPk(req?.body?.behaviorId);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + req?.body?.behaviorId
        });
    }

    // New Score Data
    const score = {
        behaviorId: Number(req?.body?.behaviorId),
        min: Number(req.body.min),
        max: Number(req.body.max),
        score: Number(req.body.score),
    };

    // Validation Schema
    const schema = {
        behaviorId: { type: 'number', optional: false, integer: true },
        min: { type: 'number', optional: false },
        max: { type: 'number', optional: false },
        score: { type: 'number', optional: false }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(score, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Save The Score
    await models.score.create(score);
    return res.status(201).json({
        message: 'Score Created Successfully'
    });
};
// Select
const select = async (req, res) => {
    // Score ID
    const id = req.params.id;

    // Find Score By ID
    const score = await models.score.findByPk(id);
    if (!score) {
        return res.status(404).json({
            message: 'No Score Found With ID ' + id
        });
    }

    // Return The Score Details
    return res.status(200).json({
        score,
        message: 'Score Found Successfully'
    });
};

// Update
const update = async (req, res) => {
    // Score ID
    const id = req.params.id;

    // Find Score By ID
    const score = await models.score.findByPk(id);
    if (!score) {
        return res.status(404).json({
            message: 'No Score Found With ID ' + id
        });
    }

    // Find Behavior
    const behavior = await models.behavior.findByPk(req?.body?.behaviorId);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + req?.body?.behaviorId
        });
    }

    // Prepare The Updated Score Data
    const updatedScore = {
        behaviorId: Number(req?.body?.behaviorId),
        min: Number(req?.body?.min),
        max: Number(req?.body?.max),
        score: Number(req?.body?.score),
    }

    // Validation Schema
    const schema = {
        behaviorId: { type: 'number', optional: false, integer: true },
        min: { type: 'number', optional: false },
        max: { type: 'number', optional: false },
        score: { type: 'number', optional: false }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(updatedScore, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Update Score In Database
    await models.score.update(updatedScore, { where: { id } });
    return res.status(200).json({
        message: 'Score Updated Successfully'
    });
};

// Delete
const destroy = async (req, res) => {
    // Score ID
    const id = req.params.id;

    // Find Score By ID
    const score = await models.score.findByPk(id);
    if (!score) {
        return res.status(404).json({
            message: 'No Score Found With ID ' + id
        });
    }

    // Delete The Score From The Database
    await models.score.destroy({ where: { id } });
    return res.status(200).json({
        message: 'Score Deleted Successfully'
    });
};

module.exports = { all, create, select, update, destroy };