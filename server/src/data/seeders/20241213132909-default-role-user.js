'use strict';

const admin = [{ profile_id: 1, role_id: 1, created_at: new Date(), updated_at: new Date() }];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('profileRoles', admin, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      'profileRoles',
      {
        profileId: admin.map((adminData) => adminData.profileId)
      },
      {}
    );
  }
};
