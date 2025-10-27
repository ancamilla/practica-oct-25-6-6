const { DataTypes, Model } = require('sequelize')

class Report extends Model {
    static ReportSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        reason: {
            type: DataTypes.STRING,
            allowNull: false
        },
        initialService: {
            type: DataTypes.DATE,
            allowNull: false,
            field: 'initial_service'
        },
        matchId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'match_id'
        },
        stateId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'state_id'
        },
        isReturnMatch: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            field: 'is_return_match'
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: DataTypes.NOW,
            field: 'created_at'
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: DataTypes.NOW,
            field: 'updated_at'
        }
    }

    static initialize(sequelize) {
        this.init(this.ReportSchema, {
            sequelize,
            modelName: 'reports',
            timestamps: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.belongsTo(models.matchs, { foreignKey: 'matchId' })
        this.belongsTo(models.reportStatus, { foreignKey: 'stateId' })
        this.hasMany(models.files, { foreignKey: "reportId", as: "files" });
    }
}

module.exports = Report 
