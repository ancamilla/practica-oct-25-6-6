'use strict';

const profiles = [
  {
    // 1
    email: 'cristian@atixlab.com',
    uid: '104104450081228763928',
    name: 'Cristian',
    provider: 'google',
    profile_status_id: 1,
    onboarding_complete: true,
    login_with_social_media: true,
    referral_source: '',
    created_at: new Date(),
    updated_at: new Date()
  }
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('profiles', profiles, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      'profiles',
      {
        email: profiles.map((profile) => profile.email)
      },
      {}
    );
  }
};
