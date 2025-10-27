const { DataTypes, Model } = require('sequelize');

class ArtistModel extends Model {
  static ArtistSchema = {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    profileId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'profile_id'
    },
    experience: {
      type: DataTypes.STRING,
      allowNull: true
    },
    instagramUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'instagram_url'
    },
    facebookUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'facebook_url'
    },
    webUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'web_url'
    },
    twitterUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'twitter_url'
    },
    regionCoverages: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'region_coverage'
    },
    specialities: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'specialities'
    },
    styles: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'styles'
    },
    nationality: {
      type: DataTypes.STRING,
      allowNull: true
    },
    previousWork: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'previous_work'
    },
    restrictions: {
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
    this.init(this.ArtistSchema, {
      sequelize,
      modelName: 'artists',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.belongsTo(models.profiles, {
      foreignKey: 'profileId',
      as: 'profiles'
    });

    this.hasMany(models.matchs, {
      foreignKey: 'artistId',
      as: 'matchs'
    });

    this.hasMany(models.files, {
      foreignKey: 'artistId',
      as: 'files'
    });

    this.hasMany(models.applicantRequirements, {
      foreignKey: 'artistId',
      as: 'applicantRequirements'
    });
  }
}

module.exports = ArtistModel;
