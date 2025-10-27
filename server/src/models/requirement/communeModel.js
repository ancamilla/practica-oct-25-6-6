const { Model, DataTypes } = require('sequelize')
class CommuneModel extends Model {
    static CommuneSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        regionCoverageId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'region_coverage_id'
        },
        createdAd: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
            field: 'created_at'
        },
        updatedAd: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
            field: 'updated_at'
        }
    }

    static initialize(sequelize) {
        this.init(this.CommuneSchema, {
            sequelize,
            modelName: 'communes',
            timestamps: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.belongsTo(models.regionCoverages, {
            foreignKey: 'regionCoverageId',
            as: 'regionCoverages'
        })

    }
}

module.exports = CommuneModel