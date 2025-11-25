'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class result extends Model {
        static associate(models) {
            result.belongsTo(models.behavior, { foreignKey: 'behaviorId', as: 'behavior' });
        }
    }
    result.init({
        userId: {
            allowNull: false,
            type: DataTypes.INTEGER
        },
        behaviorId: {
            allowNull: false,
            type: DataTypes.INTEGER
        },
        year: {
            allowNull: false,
            defaultValue: "2025",
            type: DataTypes.ENUM("2020", "2021", "2022", "2023", "2024", "2025", "2026", "2027", "2028", "2029", "2030")
        },
        score: {
            allowNull: false,
            type: DataTypes.FLOAT
        },
        value: {
            allowNull: false,
            type: DataTypes.FLOAT
        }
    }, {
        sequelize,
        modelName: 'result',
        tableName: 'results',
        timestamps: true
    });

    return result;
};