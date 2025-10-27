'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // await queryInterface.addColumn('profiles', 'first_edit_done', {
    //   type: Sequelize.BOOLEAN,
    //   allowNull: true,
    //   defaultValue: false
    // });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('profiles', 'first_edit_done');
  }
};
