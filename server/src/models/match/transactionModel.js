const { Model, DataTypes } = require('sequelize');
class Transaction extends Model {
  static TransactionSchema = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    matchId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'match_id'
    },
    transactionStatusId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'transaction_status_id'
    },
    clientCommisionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'client_commision_id'
    },
    clientCommisionAmount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'client_commision_amount'
    },
    clientAmount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'client_amount'
    },
    clientPaymentDay: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'client_payment_day'
    },
    artistPaymentDay: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'artist_payment_day'
    },
    artistCommisionId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'artist_commision_id'
    },
    artistCommisionAmount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'artist_commision_amount'
    },
    artistAmount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'artist_amount'
    },
    ArtistWasPaid: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      field: 'artist_was_paid',
      defaultValue: false
    },
    AdminPendingToPaid: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      field: 'admin_pending_to_paid',
      defaultValue: false
    },
    payType: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'pay_type'
    },
    isReturn: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      field: 'is_return',
      defaultValue: false
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'updated_at'
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'deleted_at'
    }
  };

  static initialize(sequelize) {
    this.init(this.TransactionSchema, {
      sequelize,
      modelName: 'transactions',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.belongsTo(models.matchs, {
      foreignKey: 'matchId',
      as: 'matchs'
    });
    this.belongsTo(models.transactionStatus, {
      foreignKey: 'transactionStatusId',
      as: 'transactionStatus'
    });
    this.belongsTo(models.commisions, {
      foreignKey: 'clientCommisionId',
      as: 'commisions'
    });

    this.belongsTo(models.artistCommisions, {
      foreignKey: 'artistCommisionId',
      as: 'artistCommisions'
    });

    this.hasMany(models.files, {
      foreignKey: 'transactionId',
      as: 'files'
    });
  }
}

module.exports = Transaction;
