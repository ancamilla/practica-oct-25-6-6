'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('artists', 'nationality', {
      type: Sequelize.STRING,
      allowNull: true
    });
    await queryInterface.addColumn('artists', 'previous_work', {
      type: Sequelize.STRING,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('artists', 'nationality');
    await queryInterface.removeColumn('artists', 'previous_work');
  }
};
