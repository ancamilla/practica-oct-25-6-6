'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // await queryInterface.addColumn('matchs', 'client_order_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true
    // });

    // await queryInterface.addColumn('matchs', 'client_token', {
    //   type: Sequelize.STRING,
    //   allowNull: true
    // });

    // await queryInterface.addColumn('matchs', 'client_payments_attempts', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true
    // });
  },

  down: async (queryInterface, Sequelize) => {
    // await queryInterface.removeColumn('matchs', 'client_order_id');
    // await queryInterface.removeColumn('matchs', 'client_token');
    // await queryInterface.removeColumn('matchs', 'client_payments_attempts');
  }
};
