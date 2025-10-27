'use strict';
const ProfileRole = require('../../models/profile/profileRoleModel.js');
const ProfileStatus = require('../../models/profile/ProfileStatusModel.js');
const ProfileModel = require('../../models/profile/profileModel.js');
const Admin = require('../../models/users/adminModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('profileStatus', ProfileStatus.ProfileStatusSchema);
		await queryInterface.createTable('profiles', ProfileModel.ProfileSchema);
		await queryInterface.createTable('profileRoles', ProfileRole.ProfileRoleSchema);
		await queryInterface.createTable('admins', Admin.AdminSchema);
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.dropTable('profileStatus');
		await queryInterface.dropTable('profiles');
		await queryInterface.dropTable('profileRoles');
		await queryInterface.dropTable('admins');
	}
};
