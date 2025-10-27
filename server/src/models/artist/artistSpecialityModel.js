const { DataTypes, Model } = require('sequelize')

class ArtistSpeciality extends Model {
  static ArtistSpecialitySchema = {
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
    specialityId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'speciality_id'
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
    this.init(this.ArtistSpecialitySchema, {
      sequelize,
      modelName: 'artistSpecialities',
      timestamps: true,
      paranoid: true,
      freezeTableName: true,
    })
  }

  static associate(models) {
    this.belongsTo(models.specialities, {
      foreignKey: 'specialityId',
      as: 'specialities'
    })

    this.belongsTo(models.artists, {
      foreignKey: 'artistId',
      as: 'artists'
    })
  }
}

module.exports = ArtistSpeciality 
