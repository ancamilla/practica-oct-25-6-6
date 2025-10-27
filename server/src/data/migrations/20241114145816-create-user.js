'use strict';
const Client = require('../../models/users/clientModel.js');
const Artist = require('../../models/users/artistModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('clients', Client.ClientSchema);
		await queryInterface.createTable('artists', Artist.ArtistSchema);
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.dropTable('clients');
		await queryInterface.dropTable('artists');
	}
};