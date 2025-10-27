const { DataTypes, Model } = require('sequelize');

class RegionCoverage extends Model {
	static RegionCoverageSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false
		},
		name: {
			type: DataTypes.STRING,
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
	};

	static initialize(sequelize) {
		this.init(this.RegionCoverageSchema, {
			sequelize,
			modelName: 'regionCoverages',
			timestamps: true,
			paranoid: true,
			freezeTableName: true
		});
	}

	static associate(models) {
		this.belongsToMany(models.artists, {
			through: models.artistCoverageRegions,
			foreignKey: 'regionCoverageId',
			otherKey: 'artistId',
			as: 'artists'
		});
	}
}

module.exports = RegionCoverage;
