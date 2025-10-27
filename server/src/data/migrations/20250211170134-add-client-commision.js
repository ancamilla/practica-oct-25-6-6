'use strict';
const ArtistCommision = require('../../models/match/artistCommisionModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('artistCommisions', ArtistCommision.ArtistCommisionSchema);

    // await queryInterface.addColumn('transactions', 'artist_commision_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   references: {
    //     model: 'artistCommisions',
    //     key: 'id'
    //   },
    //   onUpdate: 'CASCADE',
    //   onDelete: 'SET NULL'
    // });

    // await queryInterface.addColumn('requirements', 'artist_commision_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   references: {
    //     model: 'artistCommisions',
    //     key: 'id'
    //   },
    //   onUpdate: 'CASCADE',
    //   onDelete: 'SET NULL'
    // });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('artistCommisions');
    await queryInterface.removeColumn('transactions', 'artist_commision_id');
    await queryInterface.removeColumn('requirements', 'artist_commision_id');
  }
};
