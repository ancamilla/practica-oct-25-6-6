'use strict';

const profileStatus = [
    { name: 'Activo', created_at: new Date(), updated_at: new Date() },
    { name: 'Inactivo', created_at: new Date(), updated_at: new Date() },
    { name: 'Invitado', created_at: new Date(), updated_at: new Date() }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('profileStatus', profileStatus, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete(
            'profileStatus',
            {
                name: profileStatus.map((profileStatu) => profileStatu.name)
            },
            {}
        );
    }
};
