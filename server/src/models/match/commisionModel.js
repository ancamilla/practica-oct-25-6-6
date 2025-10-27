const { Model, DataTypes } = require('sequelize')

class Commision extends Model {
  static CommisionSchema = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    percent: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'is_active',
      defaultValue: false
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
  }

  static initialize(sequelize) {
    this.init(this.CommisionSchema, {
      sequelize,
      modelName: 'commisions',
      timestamps: true,
      paranoid: true,
      freezeTableName: true,
    })
  }

  static associate(models) {
    this.hasMany(models.transactions, {
      foreignKey: 'clientCommisionId',
      as: 'transactions'
    });

    this.hasMany(models.requirements, {
      foreignKey: 'commisionId',
      as: 'requirements',
    })
  }
}

module.exports = Commision
