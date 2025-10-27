const { Model, DataTypes } = require('sequelize')

class TransactionStatus extends Model {
    static TransactionStatusSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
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
        }
    }

    static initialize(sequelize) {
        this.init(this.TransactionStatusSchema, {
            sequelize,
            modelName: 'transactionStatus',
            timestamps: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.hasMany(models.transactions, {
            foreignKey: 'transactionStatusId',
            as: 'transactions',
        })
    }
}

module.exports = TransactionStatus