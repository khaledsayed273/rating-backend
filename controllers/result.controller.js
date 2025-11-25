// Models
const models = require('../models');

// Validator
const Validator = require('fastest-validator');

// Create
const create = async (req, res) => {
    // Find User By ID
    const user = await models.user.findByPk(req?.body?.userId);
    if (!user) {
        return res.status(404).json({
            message: 'No User Found With ID ' + req?.body?.userId
        });
    }

    // Find Behavior By ID
    const behavior = await models.behavior.findByPk(req?.body?.behaviorId);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + req?.body?.behaviorId
        });
    }

    // Find Scores By BehaviorId
    const scores = await models.score.findAll({ where: { behaviorId: behavior.id }, raw: true });
    let score = null;
    if (scores) {
        score = scores.find(s => req?.body?.value >= s.min && req?.body?.value < s.max);
    }

    // Find Comptancy By BehaviorId
    const comptancy = await models.comptancy.findByPk(behavior?.comptancyId);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + behavior?.comptancyId
        });
    }

    // Check Role
    if ((req?.user?.roleId !== 1 && req?.user?.roleId !== 2) && comptancy.roleId !== req?.user?.roleId) {
        return res.status(404).json({
            message: 'You Are Not Allowed To Create Result For This Behavior'
        });
    }

    // New Behavior Data
    const resultCreate = {
        behaviorId: Number(req?.body?.behaviorId),
        userId: Number(req?.body?.userId),
        value: Number(req?.body?.value),
        score: Number(score?.score || req?.body?.value),
        year: req?.body?.year
    };


    // Validation Schema
    const schema = {
        behaviorId: { type: 'number', optional: false, integer: true },
        userId: { type: 'number', optional: false, integer: true },
        value: { type: 'number', optional: false },
        year: { type: 'string', optional: false }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(resultCreate, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Save The result
    await models.result.create(resultCreate);
    return res.status(201).json({
        message: 'Result Created Successfully'
    });
};

// Select
const select = async (req, res) => {
    // Result ID
    const id = req.params.id;

    // Find Result By ID
    const result = await models.result.findByPk(id);
    if (!result) {
        return res.status(404).json({
            message: 'No Result Found With ID ' + id
        });
    }

    // Find Behavior By ID
    const behavior = await models.behavior.findByPk(result?.behaviorId);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + result?.behaviorId
        });
    }

    // Find Comptancy By BehaviorId
    const comptancy = await models.comptancy.findByPk(behavior?.comptancyId);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + behavior?.comptancyId
        });
    }

    // Check Role
    if ((req?.user?.roleId !== 1 && req?.user?.roleId !== 2) && comptancy.roleId !== req?.user?.roleId) {
        return res.status(404).json({
            message: 'You Are Not Allowed To Create Result For This Behavior'
        });
    }

    // Return The Result Details
    return res.status(200).json({
        result,
        message: 'Result Found Successfully'
    });
};

// Update
const update = async (req, res) => {
    // Result ID
    const id = req?.params?.id;

    // Find Result By ID
    const result = await models.result.findByPk(req?.params?.id);
    if (!result) {
        return res.status(404).json({
            message: 'No Result Found With ID ' + id
        });
    }

    // Find User By ID
    const user = await models.user.findByPk(req?.body?.userId);
    if (!user) {
        return res.status(404).json({
            message: 'No User Found With ID ' + req?.body?.userId
        });
    }

    // Find Behavior By ID
    const behavior = await models.behavior.findByPk(req?.body?.behaviorId);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + req?.body?.behaviorId
        });
    }

    // Find Scores By BehaviorId
    const scores = await models.score.findAll({ where: { behaviorId: behavior.id }, raw: true });
    let score = null;
    if (scores) {
        score = scores.find(s => req?.body?.value >= s.min && req?.body?.value < s.max);
    }
    
    // Find Comptancy By BehaviorId
    const comptancy = await models.comptancy.findByPk(behavior?.comptancyId);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + behavior?.comptancyId
        });
    }

    // Check Role
    if ((req?.user?.roleId !== 1 && req?.user?.roleId !== 2) && comptancy.roleId !== req?.user?.roleId) {
        return res.status(404).json({
            message: 'You Are Not Allowed To Create Result For This Behavior'
        });
    }

    // Prepare The Updated Result Data
    const updatedResult = {
        behaviorId: Number(req?.body?.behaviorId),
        userId: Number(req?.body?.userId),
        value: Number(req?.body?.value),
        score: Number(score?.score || req?.body?.value),
        year: req?.body?.year
    }

    // Validation schema
    const schema = {
        behaviorId: { type: 'number', optional: false, integer: true },
        userId: { type: 'number', optional: false, integer: true },
        value: { type: 'number', optional: false },
        year: { type: 'string', optional: false }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(updatedResult, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Update Result In Database
    await models.result.update(updatedResult, { where: { id } });
    return res.status(200).json({
        message: 'Result Updated Successfully'
    });
};

// Delete
const destroy = async (req, res) => {
    // Result ID
    const id = req.params.id;

    // Find Result By ID
    const result = await models.result.findByPk(id);
    if (!result) {
        return res.status(404).json({
            message: 'No Result Found With ID ' + id
        });
    }

    // Find Behavior By ID
    const behavior = await models.behavior.findByPk(result?.behaviorId);
    if (!behavior) {
        return res.status(404).json({
            message: 'No Behavior Found With ID ' + result?.behaviorId
        });
    }

    // Find Comptancy By BehaviorId
    const comptancy = await models.comptancy.findByPk(behavior?.comptancyId);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + behavior?.comptancyId
        });
    }

    // Check Role
    if ((req?.user?.roleId !== 1 && req?.user?.roleId !== 2) && comptancy.roleId !== req?.user?.roleId) {
        return res.status(404).json({
            message: 'You Are Not Allowed To Create Result For This Behavior'
        });
    }

    // Delete The Result From The Database
    await models.result.destroy({ where: { id } });
    return res.status(200).json({
        message: 'Result Deleted Successfully'
    });
};

module.exports = { create, select, update, destroy };