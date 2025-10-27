const { Model, DataTypes } = require('sequelize');

class Requirement extends Model {
  static RequirementSchema = {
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
    description: {
      type: DataTypes.STRING,
      allowNull: false
    },
    budget: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    clientOrderId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'client_order_id'
    },
    clientToken: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'client_token'
    },
    considerations: {
      type: DataTypes.STRING,
      allowNull: true
    },
    nameContact: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'name_contact'
    },
    emailContact: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'email_contact'
    },
    phoneContact: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'phone_contact'
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false
    },
    estimatedTime: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'estimated_time'
    },
    awardDate: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'award_date'
    },
    serviceId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'service_id'
    },
    communeName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'commune_name'
    },
    regionName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'region_name'
    },
    clientId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'client_id'
    },
    requirementStatusId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'requirement_status_id'
    },
    commisionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'commision_id'
    },
    artistCommisionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'artist_commision_id'
    },
    isVisible: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_visible'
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
    this.init(this.RequirementSchema, {
      sequelize,
      modelName: 'requirements',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.belongsTo(models.requirementStatus, {
      foreignKey: 'requirementStatusId',
      as: 'requirementStatus'
    });

    this.hasMany(models.requirementCharacteristics, {
      foreignKey: 'requirementId',
      as: 'requirementCharacteristics'
    });

    this.hasMany(models.files, {
      foreignKey: 'requirementId',
      as: 'files'
    });

    this.hasMany(models.applicantRequirements, {
      foreignKey: 'requirementId',
      as: 'applicantRequirements'
    });

    this.hasMany(models.questions, {
      foreignKey: 'requirementId',
      as: 'questions'
    });

    this.belongsTo(models.clients, {
      foreignKey: 'clientId',
      as: 'clients'
    });

    this.belongsTo(models.services, {
      foreignKey: 'serviceId',
      as: 'services'
    });

    this.belongsTo(models.commisions, {
      foreignKey: 'commisionId',
      as: 'commisions'
    });

    this.belongsTo(models.artistCommisions, {
      foreignKey: 'artistCommisionId',
      as: 'artistCommisions'
    });

    this.hasMany(models.matchs, {
      foreignKey: 'requirementId',
      as: 'matchs'
    });
  }
}

module.exports = Requirement;
