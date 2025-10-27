'use strict';

const requirementStatus = [
	{ name: 'Sin postulaciones', created_at: new Date(), updated_at: new Date() },
	{ name: 'Con postulantes', created_at: new Date(), updated_at: new Date() },
	{ name: 'Adjudicado', created_at: new Date(), updated_at: new Date() }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('requirementStatus', requirementStatus, {});
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.bulkDelete(
			'requirementStatus',
			{
				name: requirementStatus.map((requirementStat) => requirementStat.name)
			},
			{}
		);
	}
};
