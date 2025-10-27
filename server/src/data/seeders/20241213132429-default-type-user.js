'use strict';

const admin = [{ profile_id: 1, created_at: new Date(), updated_at: new Date() }];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('admins', admin, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      'admins',
      {
        profileId: admin.map((adminData) => adminData.profile_id)
      },
      {}
    );
  }
};
