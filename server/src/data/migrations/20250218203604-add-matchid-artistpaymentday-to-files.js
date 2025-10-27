'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // await queryInterface.addColumn('files', 'match_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   references: {
    //     model: 'matchs',
    //     key: 'id'
    //   },
    //   onUpdate: 'CASCADE',
    //   onDelete: 'SET NULL'
    // });

    // await queryInterface.addColumn('transactions', 'artist_payment_day', {
    //   type: Sequelize.DATE,
    //   allowNull: true
    // });
    
    // await queryInterface.addColumn('matchs', 'closed', {
    //   type: Sequelize.BOOLEAN,
    //   allowNull: false,
    //   defaultValue: false
    // });
  },

  down: async (queryInterface, Sequelize) => {
    // await queryInterface.removeColumn('files', 'match_id');
    // await queryInterface.removeColumn('transactions', 'artist_payment_day');
    // await queryInterface.removeColumn('matchs', 'closed');
  }
};
