'use strict';

const MatchConversation = require('../../models/match/matchConversationModel');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('matchConversations', MatchConversation.MatchConversationSchema);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('matchConversations');
  }
};
