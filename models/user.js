'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class user extends Model {
        static associate(models) {
            user.belongsTo(models.role, { foreignKey: 'roleId', as: 'role' });
            user.belongsTo(models.hospital, { foreignKey: 'hospitalId', as: 'hospital' });
        }
    }

    user.init({
        fullName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false
        },
        hospitalId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        position: {
            type: DataTypes.STRING,
            allowNull: false
        },
        address: {
            type: DataTypes.STRING,
            allowNull: false
        },
        gender: {
            allowNull: false,
            defaultValue: "MALE",
            type: DataTypes.ENUM("MALE", "FEMALE")
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        hospitalId: {
            type: DataTypes.INTEGER
        },
        roleId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        sequelize,
        modelName: 'user',
        tableName: 'users',
        timestamps: true
    });
    return user;
};