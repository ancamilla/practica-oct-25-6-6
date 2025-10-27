'use strict';
const Speciality = require('../../models/artist/SpecialityModel');
const RegionCoverage = require('../../models/artist/regionCoverageModel');
const ArtistSpeciality = require('../../models/artist/artistSpecialityModel');
const ArtistCoverageRegion = require('../../models/artist/artistCoverageRegion');
const File = require('../../models/resource/fileModel');
const Style = require('../../models/artist/styleModel');
const ArtistStyle = require('../../models/artist/artistStyleModel');


/** @type {import('sequelize-cli').Migration} */
module.exports = {

	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('specialitys', Speciality.SpecialitySchema);
		await queryInterface.createTable('styles', Style.StyleSchema);
		await queryInterface.createTable('regionCoverages', RegionCoverage.RegionCoverageSchema);
		await queryInterface.createTable('artistSpecialities', ArtistSpeciality.ArtistSpecialitySchema);
		await queryInterface.createTable('artistCoverageRegions', ArtistCoverageRegion.ArtistCoverageRegionSchema);
		await queryInterface.createTable('files', File.FileSchema);
		await queryInterface.createTable('artistStyles', ArtistStyle.ArtistStyleSchema);
	},

	async down(queryInterface, Sequelize) {
		await queryInterface.dropTable('specialitys');
		await queryInterface.dropTable('styles');
		await queryInterface.dropTable('regionCoverages');
		await queryInterface.dropTable('artistSpecialities');
		await queryInterface.dropTable('artistCoverageRegions');
		await queryInterface.dropTable('files');
		await queryInterface.dropTable('artistStyles');
	}
};
