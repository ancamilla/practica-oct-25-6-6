const { Model, DataTypes } = require('sequelize')

class Evidence extends Model {
  static EvidenceSchema = {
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
    matchStatusDateId: {
      type: DataTypes.INTEGER,
      allowNull: false,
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
  }

  static initialize(sequelize) {
    this.init(this.EvidenceSchema, {
      sequelize,
      modelName: 'evidences',
      timestamps: true,
      paranoid: true,
      freezeTableName: true,
    })
  }

  static associate(models) {
    this.belongsTo(models.matchStatusDates, {
      foreignKey: 'matchStatusDateId',
      as: 'matchStatusDates',
    })

    this.hasMany(models.files, {
      foreignKey: 'evidenceId',
      as: 'files',
    })
  }
}

module.exports = Evidence 
