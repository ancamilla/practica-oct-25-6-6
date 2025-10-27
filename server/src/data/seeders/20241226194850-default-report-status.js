'use strict';

const reportStatus = [
    { name: 'En espera', created_at: new Date(), updated_at: new Date() },
    { name: 'Aprobado', created_at: new Date(), updated_at: new Date() },
    { name: 'Rechazado', created_at: new Date(), updated_at: new Date() }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('reportStatus', reportStatus, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete(
            'reportStatus',
            {
                name: reportStatus.map((reportStat) => reportStat.name)
            },
            {}
        );
    }
};
