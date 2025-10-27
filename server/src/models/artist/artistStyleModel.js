const { DataTypes, Model } = require('sequelize')

class ArtistStyle extends Model {
  static ArtistStyleSchema = {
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
    styleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'style_id'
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
    this.init(this.ArtistStyleSchema, {
      sequelize,
      modelName: 'artistStyles',
      timestamps: true,
      paranoid: true,
      freezeTableName: true,
    })
  }

  static associate(models) {
    this.belongsTo(models.styles, {
      foreignKey: 'styleId',
      as: 'styles'
    })

    this.belongsTo(models.artists, {
      foreignKey: 'artistId',
      as: 'artists'
    })
  }
}

module.exports = ArtistStyle 
