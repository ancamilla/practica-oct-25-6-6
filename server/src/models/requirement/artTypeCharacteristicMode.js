
const { Model, DataTypes } = require('sequelize')

class ArtTypeCharacteristic extends Model {
    static ArtTypeCharacteristicSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        artTypeId: {
            type:
                DataTypes.INTEGER,
            allowNull: false
        },
        characteristicId: {
            type:
                DataTypes.INTEGER,
            allowNull: false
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
        this.init(this.ArtTypeCharacteristicSchema, {
            sequelize,
            modelName: 'artTypeCharacteristics',
            timestamps: true,
            paranoid: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.belongsTo(models.artTypes, {
            foreignKey: 'artTypeId',
            as: 'artTypes'
        })

        this.belongsTo(models.characteristics, {
            foreignKey: 'characteristicId',
            as: 'characteristics'
        })
    }

}
module.exports = ArtTypeCharacteristic