'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('behaviors', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            comptancyId: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
            title: {
                allowNull: false,
                type: Sequelize.TEXT
            },
            score: {
                allowNull: false,
                type: Sequelize.FLOAT
            },
            note: {
                type: Sequelize.TEXT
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
        await queryInterface.dropTable('behaviors');
    }
};