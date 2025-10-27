const { Model, DataTypes } = require('sequelize')

class Role extends Model {
	static RoleSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false,
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false,
			unique: true,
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
		this.init(this.RoleSchema, {
			sequelize,
			modelName: 'roles',
			timestamps: true,
			paranoid: true,
			freezeTableName: true,
		})
	}

	static associate(models) {
		this.belongsToMany(models.profiles, {
			through: models.profileRoles,
			foreignKey: 'roleId',
			otherKey: 'profileId',
			as: 'profiles',
		})
	}
}
module.exports = Role 
