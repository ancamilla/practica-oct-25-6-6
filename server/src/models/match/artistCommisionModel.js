const { Model, DataTypes } = require('sequelize');

class artistCommisionModel extends Model {
  static ArtistCommisionSchema = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    percent: {
      type: DataTypes.FLOAT,
      allowNull: false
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
  };

  static initialize(sequelize) {
    this.init(this.ArtistCommisionSchema, {
      sequelize,
      modelName: 'artistCommisions',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.hasMany(models.transactions, {
      foreignKey: 'artistCommisionId',
      as: 'transactions'
    });

    this.hasMany(models.requirements, {
      foreignKey: 'artistCommisionId',
      as: 'requirements'
    });
  }
}

module.exports = artistCommisionModel;
