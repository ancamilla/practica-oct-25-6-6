'use strict';

const transactionStatus = [
    { name: 'En espera', created_at: new Date(), updated_at: new Date() },
    { name: 'Aceptado', created_at: new Date(), updated_at: new Date() },
    { name: 'Rechazado', created_at: new Date(), updated_at: new Date() }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('transactionStatus', transactionStatus, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete(
            'transactionStatus',
            {
                name: transactionStatus.map((transStat) => transStat.name)
            },
            {}
        );
    }
};
