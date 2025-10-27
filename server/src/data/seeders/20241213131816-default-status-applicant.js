'use strict';

const applicantStatus = [
    { name: 'En espera', created_at: new Date(), updated_at: new Date() },
    { name: 'Seleccionado', created_at: new Date(), updated_at: new Date() },
    { name: 'No Seleccionado', created_at: new Date(), updated_at: new Date() }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('applicantStatus', applicantStatus, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete(
            'applicantStatus',
            {
                name: applicantStatus.map((applicantStat) => applicantStat.name)
            },
            {}
        );
    }
};
