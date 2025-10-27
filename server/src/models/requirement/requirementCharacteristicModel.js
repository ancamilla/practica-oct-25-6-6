const { Model, DataTypes } = require('sequelize');
class RequirementCharacteristic extends Model {
	static RequirementCharacteristicSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false
		},
		requirementId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'requirement_id'
		},
		characteristicId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'characteristic_id'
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
		this.init(this.RequirementCharacteristicSchema, {
			sequelize,
			modelName: 'requirementCharacteristics',
			timestamps: true,
			paranoid: true,
			freezeTableName: true
		});
	}

	static associate(models) {
		this.belongsTo(models.requirements, {
			foreignKey: 'requirementId',
			as: 'requirements'
		});

		this.belongsTo(models.characteristics, {
			foreignKey: 'characteristicId',
			as: 'characteristics'
		});

		this.hasMany(models.requirementCharacteristicResponses, {
			foreignKey: 'requirementCharacteristicId',
			as: 'requirementCharacteristicResponses'
		});
	}
}

module.exports = RequirementCharacteristic;
