'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // await queryInterface.addColumn('requirements', 'client_order_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   field: 'client_order_id'
    // });
    // await queryInterface.addColumn('requirements', 'client_token', {
    //   type: Sequelize.STRING,
    //   allowNull: true,
    //   field: 'client_token'
    // });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('requirements', 'client_order_id');
    await queryInterface.removeColumn('requirements', 'client_token');
  }
};
