'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // await queryInterface.addColumn('profiles', 'accept_initial_modal', {
    //   type: Sequelize.BOOLEAN,
    //   defaultValue: false,
    //   allowNull: false
    // });
  },

  down: async (queryInterface, Sequelize) => {
    // await queryInterface.removeColumn('profiles', 'accept_initial_modal');
  }
};
