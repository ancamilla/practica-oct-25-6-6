const { DataTypes, Model } = require('sequelize');

class ArtistCoverageRegion extends Model {
	static ArtistCoverageRegionSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false
		},
		artistId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'artist_id' // Asegúrate de que este campo sea consistente con la base de datos.
		},
		regionCoverageId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'region_coverage_id' // Este es el campo correcto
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
	};

	static initialize(sequelize) {
		this.init(this.ArtistCoverageRegionSchema, {
			sequelize,
			modelName: 'artistCoverageRegions',
			timestamps: true,
			paranoid: true,
			freezeTableName: true
		});
	}

	static associate(models) {
		this.belongsTo(models.regionCoverages, {
			foreignKey: 'regionCoverageId', // Debe coincidir con el nombre del campo en el modelo de asociación
			as: 'regionCoverages' // Alias
		});

		this.belongsTo(models.artists, {
			foreignKey: 'artistId', // Clave foránea
			as: 'artists' // Alias
		});
	}
}

module.exports = ArtistCoverageRegion;
