'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.transaction(async (transaction) => {
      // Mover "Término de obra" de id=3 a id=4
      await queryInterface.bulkInsert(
        'matchStatus',
        [
          {
            name: 'Recibo conforme',
            description: 'El cliente recibe conforme lo que el artista entrego.',
            created_at: new Date(),
            updated_at: new Date()
          }
        ],
        { transaction }
      );

      await queryInterface.sequelize.query(`UPDATE "matchStatus" SET name = 'Avance de obra', description = ''  WHERE id = 3`, {
        transaction
      });

      // Mover "Recibo conforme" de id=4 a id=5
      await queryInterface.sequelize.query(
        `UPDATE "matchStatus" SET name = 'Término de obra', description = 'Se entrega lo realizado por el artista.' WHERE id = 4`,
        {
          transaction
        }
      );

      // Insertar nuevo estado "Avance de obra" en id=3
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.transaction(async (transaction) => {
      // Eliminar "Avance de obra" con id=3
      await queryInterface.sequelize.query(`DELETE FROM "matchStatus" WHERE id = 5`, {
        transaction
      });

     
    });
  }
};
