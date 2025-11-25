'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class score extends Model {
        static associate(models) {
            // define association here
        }
    }
    score.init({
        behaviorId: {
            allowNull: false,
            type: DataTypes.INTEGER
        },
        min: {
            allowNull: false,
            type: DataTypes.FLOAT
        },
        max: {
            allowNull: false,
            type: DataTypes.FLOAT
        },
        score: {
            allowNull: false,
            type: DataTypes.FLOAT
        },
    }, {
        sequelize,
        modelName: 'score',
        tableName: 'scores',
        timestamps: true
    });

    return score;
};