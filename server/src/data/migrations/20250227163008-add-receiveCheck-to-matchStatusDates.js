'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // await queryInterface.addColumn('matchStatusDates', 'receive_check', {
    //   type: Sequelize.BOOLEAN,
    //   allowNull: false,
    //   defaultValue: false
    // });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('matchStatusDates', 'receive_check');
  }
};
