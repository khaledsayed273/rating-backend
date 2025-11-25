// Models
const models = require('../models');

// Validator
const Validator = require('fastest-validator');

// bCrypt
const bcrypt = require('bcrypt');
const { Op, where: seqWhere, col } = require('sequelize');

// All
const all = async (req, res) => {
    // Hospital Include
    let hospitalInclude = {
        model: models.hospital,
        as: 'hospital',
        required: false,
    };

    // Set Hospital Where
    let where = {
        id: { [Op.ne]: 1 },
        roleId: req.query.roleId || { [Op.ne]: 1 },
        ...(req.query.hospitalId && { hospitalId: req.query.hospitalId }),
    };

    // Check User Role And Set Where
    if (req.user.roleId == 2) {
        where[Op.and] = [
            seqWhere(col('hospital.userId'), req.user.id)
        ];
    }

    // Check User Role And Set Where
    if (req.user.roleId === 3) {
        where = {
            id: { [Op.notIn]: [1, 2, 3] },
            hospitalId: req.user.hospitalId
        }
    }

    // Fetch All Users
    const users = await models.user.findAll({
        where,
        include: [
            { model: models.role, as: 'role', attributes: ['id', 'name', 'editor'] },
            hospitalInclude
        ],
        attributes: ['id', 'fullName', 'email', 'phone', 'position', 'address', 'gender']
    });

    // Check Users
    if (users.length === 0) {
        return res.status(200).json({
            users: [],
            message: 'No Users Found'
        });
    }

    // Return All Users
    return res.status(200).json({
        users,
        message: 'Users Retrieved Successfully'
    });
};

// Create
const create = async (req, res) => {
    // Check if Email Already Exists
    const existingUser = await models.user.findOne({ where: { email: req.body.email } });
    if (existingUser) {
        return res.status(409).json({
            message: 'Email Already Exists'
        });
    }

    // Find Role By ID
    const role = await models.role.findByPk(req?.body?.roleId);
    if (!role || req?.body?.roleId === 1) {
        return res.status(404).json({
            message: 'No Role Found With ID ' + req?.body?.roleId
        });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    // Create New User Object
    const user = {
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone,
        position: req.body.position,
        address: req.body.address,
        gender: req.body.gender,
        roleId: req.body.roleId,
        password: hashedPassword,
        hospitalId: req.body?.hospitalId ?? req.user?.hospitalId ?? null
    };

    // Validation
    const schema = {
        fullName: { type: 'string', optional: false, min: 3, max: 100 },
        email: { type: 'string', optional: false, min: 3, max: 100 },
        phone: { type: 'string', optional: false, min: 3, max: 100 },
        position: { type: 'string', optional: false, min: 3, max: 100 },
        address: { type: 'string', optional: false, min: 3, max: 100 },
        gender: { type: 'string', optional: false },
        roleId: { type: 'number', optional: false, integer: true },
        hospitalId: { type: 'number', optional: true, integer: true },
        password: { type: 'string', optional: false, min: 8, max: 100 }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(user, schema);

    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed',
        });
    }

    // Save New User
    await models.user.create(user);

    // Return Response
    return res.status(201).json({
        message: 'User Created Successfully'
    });

}

// Login
const login = async (req, res) => {
    // Request Data
    const requestData = {
        email: req?.body?.email,
        password: req?.body?.password,
        roleId: req?.body?.roleId
    };

    // Validation Schema
    const schema = {
        email: { type: 'string', unique: true, optional: false, min: 3, max: 100 },
        password: { type: 'string', optional: false, min: 3, max: 100 },
        roleId: { type: 'number', optional: false, integer: true }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(requestData, schema);

    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Check User
    const user = await models.user.findOne({
        where: { email: req.body.email, roleId: req.body.roleId }, include: [
            { model: models.role, as: 'role', attributes: ['id', 'name', 'editor'] }
        ]
    });
    if (!user) {
        return res.status(403).json({
            message: 'No User Found With This Email'
        });
    }

    // Check Password
    const passwordMatch = await bcrypt.compare(req.body.password, user.password);
    if (!passwordMatch) {
        return res.status(403).json({
            message: 'Password Not Correct'
        });
    }

    // Response user details
    return res.status(200).json({
        user: {
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            company: user.company,
            position: user.position,
            address: user.address,
            gender: user.gender,
            role: user.role
        },
        message: 'User Information Fetched Successfully'
    });
}

// Select
const select = async (req, res) => {
    // User ID
    const id = req.params.id;

    // Get Year
    const year = req.params.year || new Date().getFullYear();

    // Find User By ID
    const user = await models.user.findOne({
        where: { id }, include: [
            { model: models.role, as: 'role', attributes: ['id', 'name', 'editor'] },
            { model: models.hospital, as: 'hospital' }
        ],
    });

    // Check User
    if (!user || id === 1) {
        return res.status(404).json({
            message: 'No User Found With ID ' + id
        });
    }

    if (!user?.role?.id) {
        return res.status(404).json({
            message: 'User role ID is missing or invalid'
        });
    }

    // Comptancies
    const comptancies = await models.comptancy.findAll({
        where: { groupId: user?.role?.id }
    });

    // Check Comptancies
    if (!comptancies) {
        return res.status(404).json({
            message: 'No Comptancies Found For User With ID ' + user?.role?.id
        });
    }

    // Comptancies With Behaviors
    const comptanciesBehaviors = await Promise.all(
        comptancies.map(async (item) => {
            const behaviors = await models.behavior.findAll({ where: { comptancyId: item.id } });
            return {
                id: item.id,
                name: item.name,
                isAllowed: (item.roleId === req?.user?.roleId) || (req?.user?.roleId === 1 || req?.user?.roleId === 2),
                behaviors: behaviors.map((behavior) => ({
                    id: behavior.id,
                    title: behavior.title,
                    score: behavior.score,
                    note: behavior.note
                }))
            };
        })
    );

    // Comptancies With Behaviors With Results
    const comptanciesBehaviorsResults = await Promise.all(
        comptanciesBehaviors.map(async (item) => {
            item.behaviors = await Promise.all(
                item.behaviors.map(async (behavior) => {
                    const result = await models.result.findOne({ where: { userId: id, behaviorId: behavior.id, year } });
                    const scores = await models.score.count({ where: { behaviorId: behavior.id } });
                    return {
                        ...behavior,
                        result: result ? { id: result.id, score: result.score, value: result.value, year: result.year } : null,
                        scores: scores > 0
                    };
                })
            );
            return item;
        })
    );

    // Return The User Details
    return res.status(200).json({
        user: {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            company: user.company,
            position: user.position,
            address: user.address,
            gender: user.gender,
            role: user.role,
            hospitalId: user.hospitalId,
            hospital: user.hospital,
            comptancies: comptanciesBehaviorsResults
        },
        message: 'User Found Successfully'
    });
};

// Profile
const profile = async (req, res) => {
    // Get Year
    const year = req.params.year || new Date().getFullYear();

    // Comptancies
    const comptancies = await models.comptancy.findAll({
        where: { groupId: req.user?.role?.id }
    });

    // Comptancies With Behaviors
    const comptanciesBehaviors = await Promise.all(
        comptancies.map(async (item) => {
            const behaviors = await models.behavior.findAll({ where: { comptancyId: item.id } });
            return {
                id: item.id,
                name: item.name,
                isAllowed: (item.roleId === req?.user?.roleId) || (req?.user?.roleId === 1 || req?.user?.roleId === 2),
                behaviors: behaviors.map((behavior) => ({
                    id: behavior.id,
                    title: behavior.title,
                    score: behavior.score,
                    note: behavior.note,
                }))
            };
        })
    );

    // Comptancies With Behaviors With Results
    const comptanciesBehaviorsResults = await Promise.all(
        comptanciesBehaviors.map(async (item) => {
            item.behaviors = await Promise.all(
                item.behaviors.map(async (behavior) => {
                    const result = await models.result.findOne({ where: { userId: req?.user?.id, behaviorId: behavior.id, year } });
                    return {
                        ...behavior,
                        result: result ? { id: result.id, score: result.score, value: result.value, year: result.year } : null
                    };
                })
            );
            return item;
        })
    );

    // Return The User Details
    return res.status(200).json({
        user: {
            id: req.user.id,
            fullName: req.user.fullName,
            email: req.user.email,
            phone: req.user.phone,
            company: req.user.company,
            position: req.user.position,
            address: req.user.address,
            gender: req.user.gender,
            hospitalId: req.user.hospitalId,
            hospital: req.user.hospital,
            role: {
                id: req.user.role.id,
                name: req.user.role.name,
                editor: req.user.role.editor
            },
            comptancies: comptanciesBehaviorsResults
        },
        message: 'User Found Successfully'
    });
};

// Update
const update = async (req, res) => {
    // User ID
    const id = req.params.id;

    // Fetch The Existing User
    const existingUser = await models.user.findByPk(id);
    if (!existingUser || id === 1) {
        return res.status(404).json({
            message: 'No User Found With ID ' + id
        })
    }

    // Find Role By ID
    const role = await models.role.findByPk(req?.body?.roleId);
    if (!role || req?.body?.roleId === 1) {
        return res.status(404).json({
            message: 'No Role Found With ID ' + req?.body?.roleId
        });
    }

    // Find Hospital By ID
    if (req?.body?.hospitalId) {
        const hospital = await models.hospital.findByPk(req?.body?.hospitalId);
        if (!hospital) {
            return res.status(404).json({
                message: 'No Hospital Found With ID ' + req?.body?.hospitalId
            });
        }
    }

    // Check If Email Already Exists
    if (existingUser.email !== req.body.email) {
        const checkUser = await models.user.findOne({ where: { email: req.body.email } });
        if (checkUser) {
            return res.status(409).json({
                message: 'User Email Already Exists'
            });
        }
    }

    // Prepare The Updated User Data
    const updatedUser = {
        fullName: req?.body?.fullName,
        email: req?.body?.email,
        phone: req?.body?.phone,
        hospitalId: req.body?.hospitalId ?? req.user?.hospitalId ?? null,
        position: req?.body?.position,
        address: req?.body?.address,
        gender: req?.body?.gender,
        roleId: req?.body?.roleId
    }

    // Validation schema
    const schema = {
        fullName: { type: 'string', optional: false, min: 3, max: 100 },
        email: { type: 'string', optional: false, min: 3, max: 100 },
        phone: { type: 'string', optional: false, min: 3, max: 100 },
        position: { type: 'string', optional: false, min: 3, max: 100 },
        address: { type: 'string', optional: false, min: 3, max: 100 },
        gender: { type: 'string', optional: false },
        roleId: { type: 'number', optional: false, integer: true },
        hospitalId: { type: 'number', integer: true }
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(updatedUser, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Update User In Database
    await models.user.update(updatedUser, { where: { id } });
    return res.status(200).json({
        message: 'User Updated Successfully'
    });
};

// Change Password
const changePassword = async (req, res) => {
    // User ID
    const id = req.params.id;

    // Fetch The Existing User
    const existingUser = await models.user.findByPk(id);
    if (!existingUser) {
        return res.status(404).json({
            message: 'No User Found With ID ' + id
        })
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    // Prepare The Updated User Password
    const updatedUser = {
        password: hashedPassword
    }

    // Validation schema
    const schema = {
        password: { type: 'string', optional: false, min: 3, max: 100 },
    };

    const validate = new Validator();
    const checkValidate = await validate.validate(updatedUser, schema);
    if (checkValidate !== true) {
        return res.status(400).json({
            errors: checkValidate,
            message: 'Validation Failed'
        });
    }

    // Update User Password
    await models.user.update({ password: hashedPassword }, { where: { id: user.id } });
    return res.status(200).json({
        message: 'New Password Successfully Updated'
    });
};

// Delete
const destroy = async (req, res) => {
    // User ID
    const id = req.params.id;

    // Fetch The Existing User
    const user = await models.user.findByPk(id);
    if (!user || id === 1) {
        return res.status(404).json({
            message: 'No User Found With ID ' + id
        })
    }

    // Delete The User From The Database
    await models.user.destroy({ where: { id } });
    return res.status(200).json({
        message: 'User Deleted Successfully'
    });
};

module.exports = { all, create, login, select, profile, update, changePassword, destroy };