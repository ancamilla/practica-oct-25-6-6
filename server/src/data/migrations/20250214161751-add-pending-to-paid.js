'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // await queryInterface.addColumn('transactions', 'admin_pending_to_paid', {
    //   type: Sequelize.BOOLEAN,
    //   allowNull: false,
    //   defaultValue: false
    // });
  },

  down: async (queryInterface, Sequelize) => {
    // await queryInterface.removeColumn('transactions', 'admin_pending_to_paid');
  }
};
