'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('scores', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            behaviorId: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
            min: {
                allowNull: false,
                type: Sequelize.FLOAT
            },
            max: {
                allowNull: false,
                type: Sequelize.FLOAT
            },
            score: {
                allowNull: false,
                type: Sequelize.FLOAT
            },
            createdAt: {
                type: Sequelize.DATE
            },
            updatedAt: {
                type: Sequelize.DATE
            }
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('scores');
    }
};