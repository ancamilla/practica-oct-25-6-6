const { Model, DataTypes } = require('sequelize')

class ArtisRequirement extends Model {
	static ArtisRequirementSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false
		},
		artistId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'artist_id'
		},
		requirementId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'requirement_id'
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
		this.init(this.ArtisRequirementSchema, {
			sequelize,
			modelName: 'artisRequirements',
			timestamps: true,
			paranoid: true,
			freezeTableName: true
		})
	}

	static associate(models) {
		this.belongsTo(models.artists, {
			foreignKey: 'artistId',
			as: 'artists'
		})

		this.belongsTo(models.requirements, {
			foreignKey: 'requirementId',
			as: 'requirements'
		})
	}
}

module.exports = ArtisRequirement
