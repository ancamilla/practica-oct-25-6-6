const { Model, DataTypes } = require('sequelize');

class Answer extends Model {
    static AnswerSchema = {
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
        questionId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'question_id'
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
    };

    static initialize(sequelize) {
        this.init(this.AnswerSchema, {
            sequelize,
            modelName: 'answers',
            timestamps: true,
            paranoid: true,
            freezeTableName: true
        });
    }

    static associate(models) {
        this.belongsTo(models.profiles, {
            foreignKey: 'profileId',
            as: 'profiles'
        })
        this.belongsTo(models.questions, {
            foreignKey: 'questionId',
            as: 'questions'
        })
    }
}

module.exports = Answer;
