const { Model, DataTypes } = require('sequelize');

class Question extends Model {
    static QuestionSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        profileId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'profile_id'
        },
        requirementId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'requirement_id'
        },
        order: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        private: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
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
        },
        deletedAt: {
            type: DataTypes.DATE,
            allowNull: true,
            field: 'deleted_at'
        }
    };

    static initialize(sequelize) {
        this.init(this.QuestionSchema, {
            sequelize,
            modelName: 'questions',
            timestamps: true,
            paranoid: true,
            freezeTableName: true
        });
    }

    static associate(models) {
        this.hasMany(models.answers, {
            foreignKey: 'questionId',
            as: 'answers'
        })
        this.belongsTo(models.profiles, {
            foreignKey: 'profileId',
            as: 'profiles'
        })
        this.belongsTo(models.requirements, {
            foreignKey: 'requirementId',
            as: 'requirements'
        })
    }
}

module.exports = Question;
