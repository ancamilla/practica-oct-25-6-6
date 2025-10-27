'use strict';

const artData = [
	{ name: 'Artes Visuales', color: '#FF5733', created_at: new Date(), updated_at: new Date() }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.bulkInsert('artTypes', artData, {});
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.bulkDelete(
			'artTypes',
			{
				name: artData.map((artType) => artType.name)
			},
			{}
		);
	}
};
