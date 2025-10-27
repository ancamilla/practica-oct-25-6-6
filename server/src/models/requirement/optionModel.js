const { Model, DataTypes } = require('sequelize')
class Option extends Model {
    static OptionSchema = {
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
        this.init(this.OptionSchema, {
            sequelize,
            modelName: 'options',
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
    }
}

module.exports = Option