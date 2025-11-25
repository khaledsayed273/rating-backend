'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class comptancy extends Model {
        static associate(models) {
            comptancy.belongsTo(models.role, { foreignKey: 'roleId', as: 'role' });
            comptancy.belongsTo(models.role, { foreignKey: 'groupId', as: 'group' });
        }
    }

    comptancy.init({
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        roleId: {
            allowNull: false,
            type: DataTypes.INTEGER
        },
        groupId: {
            allowNull: false,
            type: DataTypes.INTEGER
        },
    }, {
        sequelize,
        modelName: 'comptancy',
        tableName: 'comptancies',
        timestamps: true
    });

    return comptancy;
};