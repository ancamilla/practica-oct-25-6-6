
const { Model, DataTypes } = require('sequelize')

class Service extends Model {
    static ServiceSchema = {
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
        artTypeId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'art_type_id'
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
        this.init(this.ServiceSchema, {
            sequelize,
            modelName: 'services',
            timestamps: true,
            paranoid: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.belongsTo(models.artTypes, {
            foreignKey: 'artTypeId',
            as: 'artTypes',
        })

        this.hasMany(models.mandatoryCharacteristics, {
            foreignKey: 'serviceId',
            as: 'mandatoryCharacteristics',
        })

        this.hasMany(models.requirements, {
            foreignKey: 'serviceId',
            as: 'requirements',
        })
    }
}

module.exports = Service