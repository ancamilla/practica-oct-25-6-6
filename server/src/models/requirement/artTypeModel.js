const { Model, DataTypes } = require('sequelize')

class ArtType extends Model {
    static ArtTypeSchema = {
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
        color: {
			type: DataTypes.STRING,
			allowNull: true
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
        this.init(this.ArtTypeSchema, {
            sequelize,
            modelName: 'artTypes',
            timestamps: true,
            paranoid: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.hasMany(models.artTypeCharacteristics, {
            foreignKey: 'artTypeId',
            as: 'artTypeCharacteristics',
        })

        this.hasMany(models.services, {
            foreignKey: 'artTypeId',
            as: 'services'
        })
        
    }
}

module.exports = ArtType
