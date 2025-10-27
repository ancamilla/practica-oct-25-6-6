const { Model, DataTypes } = require('sequelize')

class MatchStatus extends Model {
  static MatchStatusSchema = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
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
    }
  }

  static initialize(sequelize) {
    this.init(this.MatchStatusSchema, {
      sequelize,
      modelName: 'matchStatus',
      timestamps: true,
      freezeTableName: true,
    })
  }

  static associate(models) {
    this.hasMany(models.matchStatusDates, {
      foreignKey: 'matchStatusId',
      as: 'matchStatusDates',
    })
  }
}

module.exports = MatchStatus 
