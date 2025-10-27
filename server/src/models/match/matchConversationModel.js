const { Model, DataTypes } = require('sequelize')

class MatchConversation extends Model {
    static MatchConversationSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        comment: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        matchId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'match_id'
        },
        isClient: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'is_client'
        },
        orderComment: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'order_comment'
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
    }

    static initialize(sequelize) {
        this.init(this.MatchConversationSchema, {
            sequelize,
            modelName: 'matchConversations',
            timestamps: true,
            paranoid: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.belongsTo(models.matchs, {
          foreignKey: 'matchId',
          as: 'matchs'
        });

    }
}

module.exports = MatchConversation 
