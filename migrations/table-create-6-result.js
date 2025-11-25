'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('results', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            userId: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
            behaviorId: {
                allowNull: false,
                type: Sequelize.INTEGER
            },
            score: {
                allowNull: false,
                type: Sequelize.FLOAT
            },
            value: {
                allowNull: false,
                type: Sequelize.FLOAT
            },
            year: {
                allowNull: false,
                defaultValue: "2025",
                type: Sequelize.ENUM("2020", "2021", "2022", "2023", "2024", "2025", "2026", "2027", "2028", "2029", "2030")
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
        await queryInterface.dropTable('results');
    }
};