const { Model, DataTypes } = require('sequelize');

class RequirementCharacteristicResponse extends Model {
	static RequirementCharacteristicResponseSchema = {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false
		},
		requirementCharacteristicId: {
			type: DataTypes.INTEGER,
			allowNull: false,
			field: 'requirement_characteristic_id'
		},
		response: {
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
		this.init(this.RequirementCharacteristicResponseSchema, {
			sequelize,
			modelName: 'requirementCharacteristicResponses',
			timestamps: true,
			paranoid: true,
			freezeTableName: true
		});
	}

	static associate(models) {
		this.belongsTo(models.requirementCharacteristics, {
			foreignKey: 'requirementCharacteristicId',
			as: 'requirementCharacteristic'
		});
	}
}

module.exports = RequirementCharacteristicResponse;
