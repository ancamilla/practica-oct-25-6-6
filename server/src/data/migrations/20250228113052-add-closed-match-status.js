'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.transaction(async (transaction) => {
      // Mover "Término de obra" de id=3 a id=4
      await queryInterface.bulkInsert(
        'matchStatus',
        [
          {
            name: 'Cierre conforme',
            description: 'Servicio terminado conforme',
            created_at: new Date(),
            updated_at: new Date()
          }
        ],
        { transaction }
      );
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`DELETE FROM "matchStatus" WHERE id = 6`, {
        transaction
      });
    });
  }
};
