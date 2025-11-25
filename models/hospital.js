'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class hospital extends Model {
        static associate(models) {
            hospital.hasMany(models.user, { foreignKey: 'hospitalId', as: 'users' });
            hospital.belongsTo(models.user, { foreignKey: 'userId', as: 'user' });
        }
    }

    hospital.init({
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        sequelize,
        modelName: 'hospital',
        tableName: 'hospitals',
        timestamps: true
    });

    return hospital;
};