'use strict';
const Question = require('../../models/question/questionModel.js');
const Answer = require('../../models/question/answerModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('questions', Question.QuestionSchema);
    await queryInterface.createTable('answers', Answer.AnswerSchema);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('questions');
    await queryInterface.dropTable('answers');
  }
};
