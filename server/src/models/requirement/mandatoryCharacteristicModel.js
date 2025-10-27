const { Model, DataTypes } = require('sequelize')
class MandatoryCharacteristic extends Model {
    static MandatoryCharacteristicSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        serviceId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'service_id'

        },
        characteristicId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'characteristic_id'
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
        this.init(this.MandatoryCharacteristicSchema, {
            sequelize,
            modelName: 'mandatoryCharacteristics',
            timestamps: true,
            paranoid: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.belongsTo(models.characteristics, {
            foreignKey: 'characteristicId',
            as: 'characteristics'
        })

        this.belongsTo(models.services, {
            foreignKey: 'serviceId',
            as: 'services'
        })
    }
}

module.exports = MandatoryCharacteristic