'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class behavior extends Model {
        static associate(models) {
            behavior.hasOne(models.result, { foreignKey: 'behaviorId', as: 'result' });
        }
    }
    behavior.init({
        comptancyId: {
            allowNull: false,
            type: DataTypes.INTEGER
        },
        title: {
            allowNull: false,
            type: DataTypes.TEXT
        },
        score: {
            allowNull: false,
            type: DataTypes.FLOAT
        },
        note: {
            type: DataTypes.TEXT
        }
    }, {
        sequelize,
        modelName: 'behavior',
        tableName: 'behaviors',
        timestamps: true
    });

    return behavior;
};