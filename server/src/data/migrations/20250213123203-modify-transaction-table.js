'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // // Eliminar columnas antiguas
    // await queryInterface.removeColumn('transactions', 'commision_id');
    // await queryInterface.removeColumn('transactions', 'mount_commision');
    // await queryInterface.removeColumn('transactions', 'mount_artist');
    // await queryInterface.removeColumn('transactions', 'is_pay_artist');

    // // Agregar nuevas columnas
    // await queryInterface.addColumn('transactions', 'client_commision_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: false,
    //   field: 'client_commision_id'
    // });

    // await queryInterface.addColumn('transactions', 'client_commision_amount', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   field: 'client_commision_amount'
    // });

    // await queryInterface.addColumn('transactions', 'client_amount', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   field: 'client_amount'
    // });

    // await queryInterface.addColumn('transactions', 'artist_commision_amount', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   field: 'artist_commision_amount'
    // });

    // await queryInterface.addColumn('transactions', 'artist_amount', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   field: 'artist_amount'
    // });

    // await queryInterface.addColumn('transactions', 'artist_was_paid', {
    //   type: Sequelize.BOOLEAN,
    //   allowNull: false,
    //   defaultValue: false,
    //   field: 'artist_was_paid'
    // });
  },

  async down(queryInterface, Sequelize) {
    // // Revertir eliminaciones
    // await queryInterface.addColumn('transactions', 'commision_id', {
    //   type: Sequelize.INTEGER,
    //   allowNull: false,
    //   field: 'commision_id'
    // });

    // await queryInterface.addColumn('transactions', 'mount_commision', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   field: 'mount_commision'
    // });

    // await queryInterface.addColumn('transactions', 'mount_artist', {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    //   field: 'mount_artist'
    // });

    // await queryInterface.addColumn('transactions', 'is_pay_artist', {
    //   type: Sequelize.BOOLEAN,
    //   allowNull: false,
    //   defaultValue: false,
    //   field: 'is_pay_artist'
    // });

    // // Revertir nuevas columnas
    // await queryInterface.removeColumn('transactions', 'client_commision_id');
    // await queryInterface.removeColumn('transactions', 'client_commision_amount');
    // await queryInterface.removeColumn('transactions', 'client_amount');
    // await queryInterface.removeColumn('transactions', 'artist_commision_amount');
    // await queryInterface.removeColumn('transactions', 'artist_amount');
    // await queryInterface.removeColumn('transactions', 'artist_was_paid');
  }
};
