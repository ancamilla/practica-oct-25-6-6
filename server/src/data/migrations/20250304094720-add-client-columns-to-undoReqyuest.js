'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('undo_requests', 'is_client', {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
      allowNull: false
    });
    await queryInterface.addColumn('undo_requests', 'admin_approved', {
      type: Sequelize.BOOLEAN,
      allowNull: true
    });
    await queryInterface.addColumn('undo_requests', 'pending_revision', {
      type: Sequelize.BOOLEAN,
      allowNull: true
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('undo_requests', 'is_client');
    await queryInterface.removeColumn('undo_requests', 'admin_approved');
    await queryInterface.removeColumn('undo_requests', 'pending_revision');
  }
};
