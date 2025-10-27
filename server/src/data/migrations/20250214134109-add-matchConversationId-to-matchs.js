'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // await queryInterface.addColumn('matchs', 'match_conversation_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   field: 'match_conversation_id',
    //   after: 'un_done' // Opcional: coloca la columna después de `un_done`
    // });
  },

  async down(queryInterface, Sequelize) {
    // await queryInterface.removeColumn('matchs', 'match_conversation_id');
  }
};
