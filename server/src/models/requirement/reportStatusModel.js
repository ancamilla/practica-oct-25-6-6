

const { Model, DataTypes } = require('sequelize')
class ReportStatus extends Model {
    static ReportStatusSchema = {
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
        this.init(this.ReportStatusSchema, {
            sequelize,
            modelName: 'reportStatus',
            timestamps: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.hasMany(models.reports, {
            foreignKey: 'stateId',
            as: 'reports',
          })
    }
}

module.exports = ReportStatus