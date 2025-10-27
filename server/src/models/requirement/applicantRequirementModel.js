const { DataTypes, Model } = require('sequelize')

class ApplicantRequirement extends Model {
    static ApplicantRequirementSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        requirementId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'requirement_id'
        },
        artistId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'artist_id'
        },
        applicantStatusId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'applicant_status_id',
            defaultValue: 1,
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
        this.init(this.ApplicantRequirementSchema, {
            sequelize,
            modelName: 'applicantRequirements',
            timestamps: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.belongsTo(models.artists, {
            foreignKey: 'artistId',
            as: 'artists'
        })

        this.belongsTo(models.requirements, {
            foreignKey: 'requirementId',
            as: 'requirements'
        })

        this.belongsTo(models.applicantStatus, {
            foreignKey: 'applicantStatusId',
            as: 'applicantStatus'
        })
    }
}


module.exports = ApplicantRequirement 
