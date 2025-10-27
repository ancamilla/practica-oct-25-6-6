'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Crear la tabla undo_requests
    await queryInterface.createTable('undo_requests', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      match_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      reason: {
        type: Sequelize.STRING,
        allowNull: false
      },
      description: {
        type: Sequelize.STRING,
        allowNull: false
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      deleted_at: {
        type: Sequelize.DATE,
        allowNull: true
      }
    });

    // Agregar la columna undo_request_id a la tabla files
    // await queryInterface.addColumn('files', 'undo_request_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   references: {
    //     model: 'undo_requests',
    //     key: 'id'
    //   },
    //   onUpdate: 'CASCADE',
    //   onDelete: 'SET NULL'
    // });
  },

  async down(queryInterface, Sequelize) {
    // Eliminar la columna undo_request_id de la tabla files
    await queryInterface.removeColumn('files', 'undo_request_id');

    // Eliminar la tabla undo_requests
    await queryInterface.dropTable('undo_requests');
  }
};
