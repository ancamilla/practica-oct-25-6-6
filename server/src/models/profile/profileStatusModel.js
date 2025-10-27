const { Model, DataTypes } = require('sequelize')

class ProfileStatus extends Model {
	static ProfileStatusSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false,
			unique: true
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
		this.init(this.ProfileStatusSchema, {
			sequelize,
			modelName: 'profileStatus',
			timestamps: true,
			freezeTableName: true
		})
	}

	static associate(models) {
		this.hasMany(models.profiles, {
			foreignKey: 'profileStatusId',
			as: 'profiles'
		})

	}
}

module.exports = ProfileStatus
