// Models
const models = require('../models');

// Validator
const Validator = require('fastest-validator');

// All
const all = async (req, res) => {
    // Account Email
    const userEmail = req.headers.account_email;

    // Check User
    const user = await models.user.findOne({ where: { email: userEmail } });
    if (!user) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    // Prepare Params And Get Hospitals By UserId
    let params = {}
    if (user.roleId !== 1) {
        params = {
            where: { userId: user.id }
        }
    }

    // Fetch All Hospitals
    const hospitals = await models.hospital.findAll(params);
    if (hospitals.length === 0) {
        return res.status(200).json({
            hospitals: [],
            message: 'No Hospitals Found'
        });
    }

    // Return All Hospitals
    return res.status(200).json({
        hospitals,
        message: 'Hospitals Retrieved Successfully'
    });
};

// Create
const create = async (req, res) => {
    // New Hospital Data
    const hospital = {
        name: req.body.name,
        description: req.body.description,
        userId: req.user.id
    };

    // Validation Schema
    const schema = {
        name: { type: 'string', optional: false, min: 1, max: 100 },
        description: { type: 'string', optional: false },
        userId: { type: 'number', optional: false, integer: true }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(hospital, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Save The Hospital
    await models.hospital.create(hospital);
    return res.status(201).json({
        message: 'Hospital Created Successfully'
    });
};

// Select
const select = async (req, res) => {
    // Hospital ID
    const id = req.params.id;

    // Find Hospital By ID
    const hospital = await models.hospital.findByPk(id, { include: ["user"] });
    if (!hospital) {
        return res.status(404).json({
            message: 'No Hospital Found With ID ' + id
        });
    }

    // Return The Hospital Details
    return res.status(200).json({
        hospital,
        message: 'Hospital Found Successfully'
    });
};

// Update
const update = async (req, res) => {
    // Hospital ID
    const id = req.params.id;

    // Find Hospital By ID
    const hospital = await models.hospital.findByPk(id);
    if (!hospital) {
        return res.status(404).json({
            message: 'No Hospital Found With ID ' + id
        });
    }

    // Prepare The Updated Hospital Data
    const updatedHospital = {
        name: req.body.name,
        description: req.body.description
    }

    // Validation schema
    const schema = {
        name: { type: 'string', optional: false, min: 1, max: 100 },
        description: { type: 'string', optional: false }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(updatedHospital, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Update Hospital In Database
    await models.hospital.update(updatedHospital, { where: { id } });
    return res.status(200).json({
        message: 'Hospital Updated Successfully'
    });
};

// Delete
const destroy = async (req, res) => {
    // Hospital ID
    const id = req.params.id;

    // Find Hospital By ID
    const hospital = await models.hospital.findByPk(id);
    if (!hospital) {
        return res.status(404).json({
            message: 'No Hospital Found With ID ' + id
        });
    }

    // Delete The Hospital From The Database
    await models.hospital.destroy({ where: { id } });
    return res.status(200).json({
        message: 'Hospital Deleted Successfully'
    });
};

module.exports = { all, create, select, update, destroy };