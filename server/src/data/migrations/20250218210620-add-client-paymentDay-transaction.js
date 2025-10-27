'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // await queryInterface.addColumn('transactions', 'client_payment_day', {
    //   type: Sequelize.DATE,
    //   allowNull: true
    // });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('transactions', 'client_payment_day');
  }
};
