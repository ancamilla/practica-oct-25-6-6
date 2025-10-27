'use strict';

const ArtTypeCharacteristic = require('../../models/requirement/artTypeCharacteristicMode.js');
const Requirement = require('../../models/requirement/requirementModel.js');
const RequirementCharacteristic = require('../../models/requirement/requirementCharacteristicModel.js');
const RequirementCharacteristicResponse = require('../../models/requirement/requirementCharacteristicResponseModel');
const ArtType = require('../../models/requirement/artTypeModel.js');
const Characteristic = require('../../models/requirement/characteristicModel.js');
const MandatoryCharacteristic = require('../../models/requirement/mandatoryCharacteristicModel.js');
const Option = require('../../models/requirement/optionModel.js');
const RequirementStatus = require('../../models/requirement/requirementStatusModel.js');
const Service = require('../../models/requirement/serviceModel.js');
const CommuneModel = require('../../models/requirement/communeModel.js');
const ApplicantStatusModel = require('../../models/requirement/applicantStatusModel.js');
const ApplicantRequirementModel = require('../../models/requirement/applicantRequirementModel.js');
const report = require('../../models/requirement/reportModel.js');
const reportStatus = require('../../models/requirement/reportStatusModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable(
			'artTypeCharacteristics',
			ArtTypeCharacteristic.ArtTypeCharacteristicSchema
		);
		await queryInterface.createTable('requirements', Requirement.RequirementSchema);
		await queryInterface.createTable(
			'requirementCharacteristics',
			RequirementCharacteristic.RequirementCharacteristicSchema
		);
		await queryInterface.createTable(
			'requirementCharacteristicResponses',
			RequirementCharacteristicResponse.RequirementCharacteristicResponseSchema
		);
		await queryInterface.createTable('artTypes', ArtType.ArtTypeSchema);
		await queryInterface.createTable('characteristics', Characteristic.CharacteristicSchema);
		await queryInterface.createTable(
			'mandatoryCharacteristics',
			MandatoryCharacteristic.MandatoryCharacteristicSchema
		);
		await queryInterface.createTable('options', Option.OptionSchema);
		await queryInterface.createTable(
			'requirementStatus',
			RequirementStatus.RequirementStatusSchema
		);
		await queryInterface.createTable('services', Service.ServiceSchema);
		await queryInterface.createTable('communes', CommuneModel.CommuneSchema);
		await queryInterface.createTable('applicantStatus', ApplicantStatusModel.ApplicanStatusSchema);
		await queryInterface.createTable(
			'applicantRequirements',
			ApplicantRequirementModel.ApplicantRequirementSchema
		);
		await queryInterface.createTable('reports', report.ReportSchema);
		await queryInterface.createTable('reportStatus', reportStatus.ReportStatusSchema);
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.dropTable('artTypeCharacteristics');
		await queryInterface.dropTable('requirements');
		await queryInterface.dropTable('requirementCharacteristics');
		await queryInterface.dropTable('artTypes');
		await queryInterface.dropTable('characteristics');
		await queryInterface.dropTable('mandatoryCharacteristics');
		await queryInterface.dropTable('options');
		await queryInterface.dropTable('requirementStatus');
		await queryInterface.dropTable('services');
		await queryInterface.dropTable('communes');
		await queryInterface.dropTable('applicantStatus');
		await queryInterface.dropTable('applicantRequirements');
		await queryInterface.dropTable('reports');
		await queryInterface.dropTable('reportStatus');
	}
};
