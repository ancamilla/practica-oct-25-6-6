// models/ClienteModel.js
const { DataTypes, Model } = require('sequelize')

class ClientModel extends Model {
	static ClientSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false
		},
		profileId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'profile_id'
		},
		category: {
			type: DataTypes.INTEGER,
			allowNull: true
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
			defaultValue:  DataTypes.NOW,
			field: 'updated_at'
		},
		deletedAt: {
			type: DataTypes.DATE,
			allowNull: true,
			field: 'deleted_at'
		}
	}

	static initialize(sequelize) {
		this.init(this.ClientSchema, {
			sequelize,
			modelName: 'clients',
			timestamps: true,
			paranoid: true,
			freezeTableName: true
		})
	}

	static associate(models) {
		this.belongsTo(models.profiles, {
			foreignKey: 'profileId',
			as: 'profiles'
		})

		this.hasMany(models.matchs, {
			foreignKey: 'clientId',
			as: 'matchs'
		})

		this.hasMany(models.requirements, {
			foreignKey: 'clientId',
			as: 'requirements'
		})


	}
}

module.exports = ClientModel 
