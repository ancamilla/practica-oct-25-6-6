'use strict';

const commisionData = [
  { percent: 2, is_active: true, created_at: new Date(), updated_at: new Date() }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('artistCommisions', commisionData, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      'artistCommisions',
      {
        percent: commisionData.map((commision) => commision.percent)
      },
      {}
    );
  }
};
