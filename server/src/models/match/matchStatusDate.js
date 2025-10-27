const { Model, DataTypes } = require('sequelize');

class MatchStatusDate extends Model {
  static MatchStatusDateSchema = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    enableStatus: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'enable_status'
    },
    receiveCheck: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
      field: 'receive_check'
    },
    matchStatusId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'matchStatus_id'
    },
    matchId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'match_id'
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true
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
    this.init(this.MatchStatusDateSchema, {
      sequelize,
      modelName: 'matchStatusDates',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.belongsTo(models.matchStatus, {
      foreignKey: 'matchStatusId',
      as: 'MatchStatus'
    });

    this.belongsTo(models.matchs, {
      foreignKey: 'matchId',
      as: 'matchs'
    });

    this.hasMany(models.files, {
      foreignKey: 'matchStatusDateId',
      as: 'files'
    });
  }
}

module.exports = MatchStatusDate;
