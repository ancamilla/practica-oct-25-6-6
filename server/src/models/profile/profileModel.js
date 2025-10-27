const { DataTypes, Model } = require('sequelize');

class ProfileModel extends Model {
  static ProfileSchema = {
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
    uid: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true
    },
    provider: {
      type: DataTypes.STRING,
      allowNull: true
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'last_name'
    },
    rut: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true
    },
    generalRating: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: true
    },
    profileImage: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'profile_image'
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'company_name'
    },
    companyRut: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'company_rut'
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true
    },
    profileStatusId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'profile_status_id'
    },
    typeAccount: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'type_account'
    },
    accountNumber: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'account_number'
    },
    bank: {
      type: DataTypes.STRING,
      allowNull: true
    },
    bankRut: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'bank_rut'
    },
    accountHolder: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'account_holder'
    },
    companyActive: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'company_active',
      defaultValue: false
    },
    acceptInitialModal: {
      type: DataTypes.BOOLEAN,
      field: 'accept_initial_modal',
      defaultValue: false
    },
    basicProfileComplete: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'basic_profile_complete',
      defaultValue: false
    },
    firstEditDone: { // nueva columna
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'first_edit_done',
      defaultValue: false
    },
    referralSource: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'referral_source'
    },
    onBoardingComplete: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'onboarding_complete',
      defaultValue: false
    },
    loginWithSocialMedia: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'login_with_social_media'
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
    this.init(this.ProfileSchema, {
      sequelize,
      modelName: 'profiles',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.belongsTo(models.profileStatus, {
      foreignKey: 'profileStatusId',
      as: 'profileStatus'
    });

    this.belongsToMany(models.roles, {
      through: models.profileRoles,
      foreignKey: 'profileId',
      otherKey: 'roleId',
      as: 'roles'
    });

    this.hasMany(models.questions, {
      foreignKey: 'profileId',
      as: 'questions'
    });
    this.hasMany(models.answers, {
      foreignKey: 'profileId',
      as: 'answers'
    });

    this.hasMany(models.admins, {
      foreignKey: 'profileId',
      as: 'admins'
    });

    this.hasMany(models.clients, {
      foreignKey: 'profileId',
      as: 'clients'
    });

    this.hasMany(models.artists, {
      foreignKey: 'profileId',
      as: 'artists'
    });

    this.hasMany(models.feedbacks, {
      foreignKey: 'profileId',
      as: 'feedbacks'
    });
  }
}

module.exports = ProfileModel;
