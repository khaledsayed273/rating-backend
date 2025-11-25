'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class role extends Model {
        static associate(models) {
            role.hasMany(models.user, { foreignKey: 'roleId', as: 'users' });
            role.hasMany(models.comptancy, { foreignKey: 'roleId', as: 'comptancies' });
            role.hasMany(models.comptancy, { foreignKey: 'groupId', as: '' });
        }
    }

    role.init({
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        editor: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        sequelize,
        modelName: 'role',
        tableName: 'roles',
        timestamps: true
    });

    return role;
};