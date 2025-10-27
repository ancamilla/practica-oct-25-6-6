const { Model, DataTypes } = require('sequelize')

class ProfileRole extends Model {
	static ProfileRoleSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false
		},
		roleId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'role_id'
		},
		profileId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'profile_id'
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
		this.init(this.ProfileRoleSchema, {
			sequelize,
			modelName: 'profileRoles',
			timestamps: true,
			paranoid: true,
			freezeTableName: true
		})
	}

	static associate(models) {
		this.belongsTo(models.roles, {
			foreignKey: 'roleId',
			as: 'roles'
		})

		this.belongsTo(models.profiles, {
			foreignKey: 'profileId',
			as: 'profiles'
		})
	}
}

module.exports = ProfileRole
