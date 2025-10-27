const { Model, DataTypes } = require('sequelize');

class UndoRequest extends Model {
  static UndoRequestSchema = {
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
    reason: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false
    },
    isClient: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'is_client'
    },
    adminApproved: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'admin_approved'
    },
    pendingRevision: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'pending_revision'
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
    this.init(this.UndoRequestSchema, {
      sequelize,
      modelName: 'undoRequest',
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

    this.hasMany(models.files, {
      foreignKey: 'undoRequestId',
      as: 'files'
    });
  }
}

module.exports = UndoRequest;
