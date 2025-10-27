const { Model, DataTypes } = require('sequelize')
class Characteristic extends Model {
    static CharacteristicSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        name: {
            type:
                DataTypes.STRING,
            allowNull: false
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            field: 'is_active',
            defaultValue: true
        },
        type: {
            type: DataTypes.INTEGER,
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
        this.init(this.CharacteristicSchema, {
            sequelize,
            modelName: 'characteristics',
            timestamps: true,
            paranoid: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.hasMany(models.artTypeCharacteristics, {
            foreignKey: 'characteristicId',
            as: 'artTypeCharacteristics',
        })

        this.hasMany(models.mandatoryCharacteristics, {
            foreignKey: 'characteristicId',
            as: 'mandatoryCharacteristics',
        })

        this.hasMany(models.options, {
            foreignKey: 'characteristicId',
            as: 'options',
        })

        this.hasMany(models.requirementCharacteristics, {
            foreignKey: 'characteristicId',
            as: 'requirementCharacteristics',
        })
    }
}

module.exports = Characteristic
