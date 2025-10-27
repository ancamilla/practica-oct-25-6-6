// models/ArtistaModel.js
const { DataTypes, Model } = require("sequelize");

class FeedbackModel extends Model {
    static FeedBackSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        commentary: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        rating: {
            type: DataTypes.FLOAT,
            allowNull: true,
        },
        profileId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "profile_id",
        },
        matchId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "match_id",
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: DataTypes.NOW,
            field: "created_at",
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: true,
            defaultValue: DataTypes.NOW,
            field: "updated_at",
        }
    };

    static initialize(sequelize) {
        this.init(this.FeedBackSchema, {
            sequelize,
            modelName: "feedbacks",
            timestamps: true,
            freezeTableName: true,
        });
    }

    static associate(models) {
        this.belongsTo(models.profiles, {
            foreignKey: "profileId",
            as: "profiles",
        });

        this.belongsTo(models.matchs, {
            foreignKey: "matchId",
            as: "matchs",
        });
    }
}

module.exports = FeedbackModel;
