// Models
const { Op } = require('sequelize');
const models = require('../models');

// Validator
const Validator = require('fastest-validator');

// All
const all = async (req, res) => {
    // Fetch All Roles
    const roles = await models.role.findAll({
        where: { id: { [Op.notIn]: [1, 2] } }
    });
    if (roles.length === 0) {
        return res.status(200).json({
            roles: [],
            message: 'No Roles Found'
        });
    }

    // Return All Roles
    return res.status(200).json({
        roles,
        message: 'Roles Retrieved Successfully'
    });
};

// Create
const create = async (req, res) => {
    // Check If Name Already Exists
    const checkRole = await models.role.findOne({ where: { name: req.body.name } });
    if (checkRole) {
        return res.status(409).json({
            message: 'Role Name Already Exists'
        });
    };

    // New Role Data
    const role = {
        name: req?.body?.name,
        editor: req?.body?.editor || false
    };

    // Validation Schema
    const schema = {
        name: { type: 'string', optional: false, min: 1, max: 100 }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(role, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Save The Role
    await models.role.create(role);
    return res.status(201).json({
        message: 'Role Created Successfully'
    });
};

// Select
const select = async (req, res) => {
    // Role ID
    const id = req.params.id;

    // Find Role By ID
    const role = await models.role.findByPk(id);
    if (!role || id === 1) {
        return res.status(404).json({
            message: 'No Role Found With ID ' + id
        });
    }

    // Return The Role Details
    return res.status(200).json({
        role,
        message: 'Role Found Successfully'
    });
};

// Update
const update = async (req, res) => {
    // Role ID
    const id = req.params.id;

    // Cheack Default Roles
    if (id === 1 || id === 2) {
        return res.status(400).json({
            message: 'Cannot Update Default Roles'
        });
    }

    // Fetch The Existing Role
    const existingRole = await models.role.findByPk(id);
    if (!existingRole) {
        return res.status(404).json({
            message: 'No Role Found With ID ' + id
        })
    }

    // Check If Name Already Exists
    if (existingRole.name !== req.body.name) {
        const checkRole = await models.role.findOne({ where: { name: req.body.name } });
        if (checkRole) {
            return res.status(409).json({
                message: 'Role Name Already Exists'
            });
        }
    }

    // Prepare The Updated Role Data
    const updatedRole = {
        name: req.body.name,
        editor: req?.body?.editor || false
    }

    // Validation schema
    const schema = {
        name: { type: 'string', optional: false, min: 1, max: 100 }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(updatedRole, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Update Role In Database
    await models.role.update(updatedRole, { where: { id } });
    return res.status(200).json({
        message: 'Role Updated Successfully'
    });
};

// Delete
const destroy = async (req, res) => {
    // Role ID
    const id = req.params.id;

    // Cheack Default Roles
    if (id === 1 || id === 2 || id === 3) {
        return res.status(400).json({
            message: 'Cannot Delete Default Roles'
        });
    }

    // Fetch The Existing Role
    const role = await models.role.findByPk(id);
    if (!role) {
        return res.status(404).json({
            message: 'No Role Found With ID ' + id
        })
    }

    // Check if any users have this role
    const usersWithRole = await models.user.findOne({ where: { roleId: id } });
    if (usersWithRole) {
        return res.status(400).json({
            message: 'لا يمكن حذف الصلاحية لان يوجد مستخدمون بها'
        });
    }

    // Delete The Role From The Database
    await models.role.destroy({ where: { id } });
    return res.status(200).json({
        message: 'Role Deleted Successfully'
    });
};

// All Users
const allUsers = async (req, res) => {
    // Role ID
    const id = req.params.id;

    // Find Role By ID
    const role = await models.role.findByPk(id);
    if (!role || id === 1) {
        return res.status(404).json({
            message: 'No Role Found With ID ' + id
        });
    }

    // Fetch All Users By Role ID
    const users = await models.user.findAll({ where: { roleId: id }, include: [{ model: models.role, as: 'role', attributes: ['id', 'name'] }], attributes: ['id', 'fullName', 'email', 'phone', 'company', 'position', 'address', 'gender'] });
    if (users.length === 0) {
        return res.status(200).json({
            users: [],
            message: 'No Users Found With Role ID ' + id
        });
    }

    // Return all users
    return res.status(200).json({
        users,
        message: 'Users Retrieved Successfully'
    });
};

module.exports = { all, create, select, update, destroy, allUsers };