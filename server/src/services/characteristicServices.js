const chatacteristicModel = require('../models/requirement/characteristicModel.js');
const { validateParams } = require('../utils/index.js');
const optionModel = require('../models/requirement/optionModel.js');
class characteristicServices {
	async getAll() {
		try {
			const characteristics = await chatacteristicModel.findAll({
				include: [
					{
						model: optionModel,
						as: 'options',
						attributes: ['id', 'name']
					}
				]
			});
			return characteristics;
		} catch (error) {
			throw new Error(`Error al obtener las comisiones: ${error.message}`);
		}
	}

	async getOne(characteristicId) {
		try {
			const characteristics = await chatacteristicModel.findByPk(characteristicId, {
				include: [
					{
						model: optionModel,
						as: 'options',
						attributes: ['id', 'name']
					}
				]
			});
			return characteristics;
		} catch (error) {
			throw new Error(`Error al obtener las comisiones: ${error.message}`);
		}
	}

	async getActive() {
		try {
			const characteristic = await chatacteristicModel.findAll({
				where: { isActive: true }
			});

			if (!characteristic) {
				throw new Error('No se encontró una caracteristica activa.');
			}

			return characteristic;
		} catch (error) {
			throw new Error(`Error al obtener la caracteristica activa: ${error.message}`);
		}
	}

	// Cambiar el estado activo de una caracteristica
	async active(characteristicId, activeStatus) {
		try {
			const characteristic = await chatacteristicModel.findByPk(characteristicId);
			if (!characteristic) throw new Error('No se encontró la caracteristica.');

			if (activeStatus) {
				await chatacteristicModel.update(
					{ activeStatus: false },
					{ where: { activeStatus: true } }
				);
			}

			characteristic.activeStatus = activeStatus;
			await characteristic.save();
			return characteristic;
		} catch (error) {
			throw new Error(`Error al cambiar el estado de la caracteristica: ${error.message}`);
		}
	}

	async changeStatus(characteristicId, isActive) {
		try {
			const characteristic = await chatacteristicModel.findByPk(characteristicId);
			if (!characteristic) throw new Error('No se encontró la caracteristica.');

			characteristic.isActive = isActive;
			await characteristic.save();

			return characteristic;
		} catch (error) {
			throw new Error(`Error al cambiar el estado de la caracteristica: ${error.message}`);
		}
	}

	async update(characteristicId, body) {
		try {
			const { option, ...rest } = body;

			const characteristic = await chatacteristicModel.findByPk(characteristicId);
			if (!characteristic) throw new Error('No se encontró la característica.');

			await characteristic.update(rest);
			if (option.length > 0) {
				const currentOption = await optionModel.findAll({ where: { characteristicId } });

				if (currentOption.length > 0) {
					await optionModel.destroy({
						where: {
							characteristicId
						},
						force: true
					});
				}

				const mandatoryRecords = option.map((opt) => ({
					name: opt,
					characteristicId
				}));
				await optionModel.bulkCreate(mandatoryRecords);
			} else {
				await optionModel.destroy({ where: { characteristicId }, force: true });
			}

			return characteristic;
		} catch (error) {
			throw new Error(`Error al actualizar la característica: ${error.message}`);
		}
	}

	async create(body) {
		try {
			const { option, ...rest } = body;
			const validation = validateParams.validateFormData(rest);
			if (!validation.valid) throw new Error(`${validation.error}`);
			const newcharacteristic = await chatacteristicModel.create(rest);
			if (option.length > 0) {
				const optionRecords = option.map((name) => ({
					name: name,
					characteristicId: newcharacteristic.id
				}));

				await optionModel.bulkCreate(optionRecords);
			}
			return newcharacteristic;
		} catch (error) {
			throw new Error(`Error al crear la caracteristica: ${error.message}`);
		}
	}

	async delete(characteristicId) {
		try {
			const characteristic = await chatacteristicModel.findByPk(characteristicId);

			if (!characteristic) throw new Error('No se encontró la caracteristica.');

			await characteristic.destroy();
			await optionModel.destroy({ where: { characteristicId } });

			return characteristic;
		} catch (error) {
			throw new Error(`Error al Eliminar la caracteristica: ${error.message}`);
		}
	}
}

module.exports = characteristicServices;
