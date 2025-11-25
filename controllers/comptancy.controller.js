// Models
const models = require('../models');

// Validator
const Validator = require('fastest-validator');

// All
const all = async (req, res) => {
    // Fetch All Comptancies
    const competencies = await models.comptancy.findAll({ include: ['role', 'group'] });
    if (competencies.length === 0) {
        return res.status(200).json({
            competencies: [],
            message: 'No Competencies Found'
        });
    }

    // Return All Competencies
    return res.status(200).json({
        competencies,
        message: 'Competencies Retrieved Successfully'
    });
};

// Create
const create = async (req, res) => {
    // Find Role By ID
    const role = await models.role.findByPk(req?.body?.roleId);
    if (!role || req?.body?.roleId === 1) {
        return res.status(404).json({
            message: 'No Role Found With ID ' + req?.body?.roleId
        });
    }

    // Find Group By ID
    const group = await models.role.findByPk(req?.body?.groupId);
    if (!group || req?.body?.groupId === 1) {
        return res.status(404).json({
            message: 'No Group Found With ID ' + req?.body?.groupId
        });
    }

    // New Comptancy Data
    const comptancy = {
        name: req.body.name,
        roleId: req.body.roleId,
        groupId: req.body.groupId,
    };

    // Validation Schema
    const schema = {
        name: { type: 'string', optional: false, min: 1, max: 100 },
        roleId: { type: 'number', optional: false, integer: true },
        groupId: { type: 'number', optional: false, integer: true }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(comptancy, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Save The Comptancy
    await models.comptancy.create(comptancy);
    return res.status(201).json({
        message: 'Comptancy Created Successfully'
    });
};

// Select
const select = async (req, res) => {
    // Comptancy ID
    const id = req.params.id;

    // Find Comptancy By ID
    const comptancy = await models.comptancy.findByPk(id, { include: ['role', 'group'] });
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + id
        });
    }

    // Return The Comptancy Details
    return res.status(200).json({
        comptancy,
        message: 'Comptancy Found Successfully'
    });
};

// Update
const update = async (req, res) => {
    // Comptancy ID
    const id = req.params.id;

    // Find Comptancy By ID
    const comptancy = await models.comptancy.findByPk(id);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + id
        });
    }

    // Find Role By ID
    const role = await models.role.findByPk(req?.body?.roleId);
    if (!role || req?.body?.roleId === 1) {
        return res.status(404).json({
            message: 'No Role Found With ID ' + req?.body?.roleId
        });
    }

    // Find Group By ID
    const group = await models.role.findByPk(req?.body?.groupId);
    if (!group || req?.body?.groupId === 1) {
        return res.status(404).json({
            message: 'No Group Found With ID ' + req?.body?.groupId
        });
    }

    // Prepare The Updated Comptancy Data
    const updatedComptancy = {
        name: req.body.name,
        roleId: req.body.roleId,
        groupId: req.body.groupId
    }

    // Validation schema
    const schema = {
        name: { type: 'string', optional: false, min: 1, max: 100 },
        roleId: { type: 'number', optional: false, integer: true },
        groupId: { type: 'number', optional: false, integer: true }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(updatedComptancy, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Update Comptancy In Database
    await models.comptancy.update(updatedComptancy, { where: { id } });
    return res.status(200).json({
        message: 'Comptancy Updated Successfully'
    });
};

// Delete
const destroy = async (req, res) => {
    // Comptancy ID
    const id = req.params.id;

    // Find Comptancy By ID
    const comptancy = await models.comptancy.findByPk(id);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + id
        });
    }

    // Delete The Comptancy From The Database
    await models.comptancy.destroy({ where: { id } });
    return res.status(200).json({
        message: 'Comptancy Deleted Successfully'
    });
};

// Behaviors
const behaviors = async (req, res) => {
    // Comptancy ID
    const id = req.params.id;

    // Find Comptancy By ID
    const comptancy = await models.comptancy.findByPk(id);
    if (!comptancy) {
        return res.status(404).json({
            message: 'No Comptancy Found With ID ' + id
        });
    }

    // Find Behaviors By Comptancy ID
    const behaviors = await models.behavior.findAll({ where: { comptancyId: id } });

    // Finel Behaviors
    const finalBehaviors = await Promise.all(
        behaviors.map(async (item) => {
            const count = await models.score.count({ where: { behaviorId: item.id } });
            const plainItem = item.get({ plain: true });
            plainItem.scores = count > 0;
            return plainItem;
        })
    );

    // Return Behaviors
    return res.status(200).json({
        behaviors: finalBehaviors,
        message: 'Behaviors Found Successfully'
    });
};

module.exports = { all, create, select, update, destroy, behaviors };