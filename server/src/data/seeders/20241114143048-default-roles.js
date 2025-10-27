'use strict';

const roles = [
    { name: 'ADMINISTRADOR', created_at: new Date(), updated_at: new Date() },
    { name: 'CLIENTE', created_at: new Date(), updated_at: new Date() },
    { name: 'ARTISTA', created_at: new Date(), updated_at: new Date() }
];
/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('roles', roles, {});
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.bulkDelete(
			'roles',
			{
				name: roles.map((role) => role.name)
			},
			{}
		);
	}
};
