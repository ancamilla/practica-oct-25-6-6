const { Model, DataTypes } = require('sequelize');

class File extends Model {
  static FileSchema = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    data: {
      type: DataTypes.STRING,
      allowNull: false
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    format: {
      type: DataTypes.STRING,
      allowNull: false
    },
    artistId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'artist_id'
    },
    matchStatusDateId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'match_status_date_id'
    },
    requirementId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'requirement_id'
    },
    undoRequestId: { // nuevo
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'undo_request_id'
    },
    matchId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'match_id'
    },
    transactionId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'transaction_id'
    },
    reportId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'report_id'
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
    this.init(this.FileSchema, {
      sequelize,
      modelName: 'files',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.belongsTo(models.artists, {
      foreignKey: 'artistId',
      as: 'artists',
      constraints: false
    });

    this.belongsTo(models.matchStatusDates, {
      foreignKey: 'matchStatusDateId',
      as: 'matchStatusDates',
      constraints: false
    });

    this.belongsTo(models.requirements, {
      foreignKey: 'requirementId',
      as: 'requirements',
      constraints: false
    });

    this.belongsTo(models.matchs, {
      foreignKey: 'matchId',
      as: 'matches',
      constraints: false
    });

    this.belongsTo(models.transactions, {
      foreignKey: 'transactionId',
      as: 'transactions',
      constraints: false
    });

    this.belongsTo(models.undoRequest, {
      foreignKey: 'undoRequestId',
      as: 'undoRequest',
      constraints: false
    });

    this.belongsTo(models.reports, {
      foreignKey: 'reportId',
      as: 'reports',
      constraints: false
    });
  }
}

module.exports = File;
