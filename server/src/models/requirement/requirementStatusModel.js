

const { Model, DataTypes } = require('sequelize')
class RequirementStatus extends Model {
    static RequirementStatusSchema = {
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
        this.init(this.RequirementStatusSchema, {
            sequelize,
            modelName: 'requirementStatus',
            timestamps: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.hasMany(models.requirements, {
            foreignKey: 'requirementStatusId',
            as: 'requirements',
          })
    }
}

module.exports = RequirementStatus