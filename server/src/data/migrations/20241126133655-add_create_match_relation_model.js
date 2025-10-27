'use strict';

const Match = require('../../models/match/matchModel.js');
const MatchStatus = require('../../models/match/matchStatusModel.js');
const MatchStatusDate = require('../../models/match/matchStatusDate.js');
const TransactionStatus = require('../../models/match/transactionStatusModel.js');
const Commision = require('../../models/match/commisionModel.js');
const Transaction = require('../../models/match/transactionModel.js');
const feedBackModel = require('../../models/profile/feedbackModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('matchs', Match.MatchSchema);
        await queryInterface.createTable('matchStatus', MatchStatus.MatchStatusSchema);
        await queryInterface.createTable('matchStatusDates', MatchStatusDate.MatchStatusDateSchema);
        // await queryInterface.createTable('evidences', Evidence.EvidenceSchema);
        await queryInterface.createTable('feedbacks', feedBackModel.FeedBackSchema);
        await queryInterface.createTable('transactionStatus', TransactionStatus.TransactionStatusSchema);
        await queryInterface.createTable('commisions', Commision.CommisionSchema);
        await queryInterface.createTable('transactions', Transaction.TransactionSchema);
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('commision');
        // await queryInterface.dropTable('Evidence');
        await queryInterface.dropTable('match');
        await queryInterface.dropTable('matchStatusDates');
        await queryInterface.dropTable('matchStatus');
        await queryInterface.dropTable('transaction');
        await queryInterface.dropTable('transactionStatus');
        await queryInterface.dropTable('feedbacks');

    }
};
