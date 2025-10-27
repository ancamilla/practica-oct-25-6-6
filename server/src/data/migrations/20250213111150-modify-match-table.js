'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
  //   await queryInterface.removeColumn('matchs', 'send_pay');
  //   await queryInterface.removeColumn('matchs', 'undid');

  //   await queryInterface.addColumn('matchs', 'client_paid', {
  //     type: Sequelize.BOOLEAN,
  //     allowNull: false,
  //     defaultValue: false
  //   });

  //   await queryInterface.addColumn('matchs', 'artist_paid', {
  //     type: Sequelize.BOOLEAN,
  //     allowNull: false,
  //     defaultValue: false
  //   });

  //   await queryInterface.addColumn('matchs', 'un_done', {
  //     type: Sequelize.BOOLEAN,
  //     allowNull: true,
  //     defaultValue: false
  //   });
  // },

  // async down(queryInterface, Sequelize) {
  //   await queryInterface.addColumn('matchs', 'send_pay', {
  //     type: Sequelize.BOOLEAN,
  //     allowNull: true
  //   });

  //   await queryInterface.addColumn('matchs', 'undid', {
  //     type: Sequelize.BOOLEAN,
  //     allowNull: true,
  //     defaultValue: false
  //   });

  //   await queryInterface.removeColumn('matchs', 'client_paid');
  //   await queryInterface.removeColumn('matchs', 'artist_paid');
  //   await queryInterface.removeColumn('matchs', 'un_done');
  }
};
