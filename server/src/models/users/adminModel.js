// models/ArtistaModel.js
const { DataTypes, Model } = require('sequelize')

class AdminModel extends Model {
	static AdminSchema = {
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
		token: {
			type: DataTypes.STRING,
			allowNull: true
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
		this.init(this.AdminSchema, {
			sequelize,
			modelName: 'admins',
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
	}
}


module.exports = AdminModel 
