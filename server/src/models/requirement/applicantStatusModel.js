

const { Model, DataTypes } = require('sequelize')
class ApplicantStatus extends Model {
    static ApplicanStatusSchema = {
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
        this.init(this.ApplicanStatusSchema, {
            sequelize,
            modelName: 'applicantStatus',
            timestamps: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.hasMany(models.applicantRequirements, {
            foreignKey: 'applicantStatusId',
            as: 'applicantRequirements',
        })
    }
}

module.exports = ApplicantStatus