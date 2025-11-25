// Models
const models = require('../models');

// Role
const role = (rolesArray) => {
    return async (req, res, next) => {
        // Check Roles Exist
        const roleExist = await models.role.findAll({ where: { name: rolesArray } });
        if (!roleExist || roleExist.length === 0) {
            return res.status(401).json({
                message: 'Unauthorized'
            });
        }

        // Check User Role
        const roleIds = roleExist.map((role) => role.id);
        if (!roleIds.includes(req.user.roleId)) {
            return res.status(401).json({
                message: 'Unauthorized'
            });
        }

        // Go To Next
        next();
    }
}

module.exports = role;