const { DataTypes, Model } = require('sequelize')

class Portfolio extends Model {
    static PortfolioSchema = {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        artistId: {
            type: DataTypes.INTEGER,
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
        },
        deletedAt: {
            type: DataTypes.DATE,
            allowNull: true,
            field: 'deleted_at'
        }
    }

    static initialize(sequelize) {
        this.init(this.PortfolioSchema, {
            sequelize,
            modelName: 'portfolios',
            timestamps: true,
            paranoid: true,
            freezeTableName: true,
        })
    }

    static associate(models) {
        this.belongsTo(models.artists, {
            foreignKey: 'artistId',
            as: 'artists'
        })

        this.hasMany(models.files, {
            foreignKey: 'portfolioId',
            as: 'files'
        })

    }
}

module.exports = Portfolio 
