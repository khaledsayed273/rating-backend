// Models
const models = require('../models');

// Authenticate
const authenticate = async (req, res, next) => {
    // Account Email    
    const accountEmail = req.headers.account_email;
    if (!accountEmail) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    // Check User
    const userExist = await models.user.findOne({ where: { email: accountEmail }, include: [{ model: models.role, as: 'role', attributes: ['id', 'name', 'editor'] }, { model: models.hospital, as: 'hospital' }] });
    if (!userExist) {
        return res.status(401).json({
            message: 'No user found'
        });
    }

    req.user = userExist;
    next();
}

module.exports = authenticate;