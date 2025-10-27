const { Model, DataTypes } = require('sequelize');

class Match extends Model {
  static MatchSchema = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    artistId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'artist_id'
    },
    clientId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'client_id'
    },
    requirementId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'requirement_id'
    },
    clientPaid: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'client_paid'
    },
    clientOrderId: {
      // nuevz
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'client_order_id'
    },
    clientToken: {
      // nueva
      type: DataTypes.STRING,
      allowNull: true,
      field: 'client_token'
    },
    clientPaymentsAttempts: {
      // nueva
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'client_payments_attempts'
    },
    artistPaid: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'artist_paid'
    },
    closed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'closed'
    },
    unDone: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
      field: 'un_done'
    },

    createdAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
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
    this.init(this.MatchSchema, {
      sequelize,
      modelName: 'matchs',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.hasMany(models.matchStatusDates, {
      foreignKey: 'matchId',
      as: 'matchstatusDates'
    });

    this.hasMany(models.transactions, {
      foreignKey: 'matchId',
      as: 'transactions'
    });

    this.hasMany(models.undoRequest, {
      foreignKey: 'matchId',
      as: 'undoRequest'
    });

    this.hasMany(models.matchConversations, {
      foreignKey: 'matchId',
      as: 'matchConversations'
    });

    this.hasMany(models.reports, {
      foreignKey: 'matchId',
      as: 'reports'
    });

    this.hasMany(models.feedbacks, {
      foreignKey: 'matchId',
      as: 'feedbacks'
    });

    this.hasMany(models.files, {
      foreignKey: 'matchId',
      as: 'files'
    });

    this.belongsTo(models.requirements, {
      foreignKey: 'requirementId',
      as: 'requirements'
    });

    this.belongsTo(models.artists, {
      foreignKey: 'artistId',
      as: 'artists'
    });

    this.belongsTo(models.clients, {
      foreignKey: 'clientId',
      as: 'clients'
    });
  }
}

module.exports = Match;
