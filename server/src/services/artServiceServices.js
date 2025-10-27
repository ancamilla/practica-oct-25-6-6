const artTypeModel = require('../models/requirement/artTypeModel.js');
const serviceModel = require('../models/requirement/serviceModel.js');
const optionsModel = require('../models/requirement/optionModel.js');
const mandatoryCharacteristicModel = require('../models/requirement/mandatoryCharacteristicModel.js');
const { validateParams } = require('../utils/index.js');
const chatacteristicModel = require('../models/requirement/characteristicModel.js');

class ArtistServiceServices {
	async getAll() {
		try {
			const artTypeServices = await artTypeModel.findAll({
				attributes: ['id', 'name', 'color'],
				include: [
					{
						model: serviceModel,
						as: 'services',
						attributes: ['id', 'name'],
						include: [
							{
								model: mandatoryCharacteristicModel,
								as: 'mandatoryCharacteristics',
								attributes: ['id', 'characteristicId'],
								include: [
									{
										model: chatacteristicModel,
										as: 'characteristics',
										attributes: ['id', 'name', 'type'],
										include: {
											model: optionsModel,
											as: 'options',
											attributes: ['id', 'name']
										}
									}
								]
							}
						]
					}
				]
			});
			return artTypeServices;
		} catch (error) {
			throw new Error(`Error al obtener las artes y servicio: ${error.message}`);
		}
	}

	async update(artTypeId, body) {
		try {
			const { artName, color } = body;

			const ArtType = await artTypeModel.findByPk(artTypeId);
			if (!ArtType) throw new Error('No se encontró la el tipo de arte.');

			const validation = validateParams.validateFormData(artName);
			if (!validation.valid) throw new Error(`${validation.error}`);
			ArtType.name = artName;
			ArtType.color = color;
			await ArtType.save();

			return ArtType;
		} catch (error) {
			throw new Error(`Error al actualizar el tipo de arte y sus servicios: ${error.message}`);
		}
	}

	async create(body) {
		try {
			const { artName, color } = body;

			const validation = validateParams.validateFormData(artName);
			if (!validation.valid) throw new Error(`${validation.error}`);

			const checkArtType = await artTypeModel.findOne({ where: { name: artName } });
			if (checkArtType) throw new Error('El nombre ya existe');
			const newArtType = await artTypeModel.create({ name: artName, color });

			return newArtType;
		} catch (error) {
			throw new Error(`Error al crear la el arte: ${error.message}`);
		}
	}

	async delete(artTypeId) {
		try {
			const artType = await artTypeModel.findByPk(artTypeId);
			if (!artType) throw new Error('No se encontró la el tipo de arte.');
			const checkServices = await serviceModel.findAll({ where: { artTypeId: artTypeId } });
			if (checkServices.length > 0) {
				await serviceModel.destroy({
					where: { artTypeId: artTypeId }
				});
			}

			await artType.destroy();
			return artType;
		} catch (error) {
			throw new Error(`Error al Eliminar la caracteristica: ${error.message}`);
		}
	}

	async createService(body) {
		try {
			const { serviceName, artTypeId, characteristicId } = body;

			const validation = validateParams.validateFormData(body);
			if (!validation.valid) throw new Error(`${validation.error}`);

			const checkArtType = await serviceModel.findOne({ where: { name: serviceName, artTypeId } });
			if (checkArtType) throw new Error('El nombre ya existe para este tipo de arte.');
			const newArtTypeService = await serviceModel.create({ name: serviceName, artTypeId });
			if (characteristicId && characteristicId.length > 0) {
				const mandatoryRecords = characteristicId.map((id) => ({
					serviceId: newArtTypeService.id,
					characteristicId: id
				}));

				await mandatoryCharacteristicModel.bulkCreate(mandatoryRecords);
			}
			return newArtTypeService;
		} catch (error) {
			throw new Error(`Error al crear la el arte: ${error.message}`);
		}
	}

	async updatesArtService(serviceId, body) {
		try {
			const { serviceName, characteristicId } = body;

			const validation = validateParams.validateFormData(serviceName);
			if (!validation.valid) throw new Error(`${validation.error}`);

			const service = await serviceModel.findByPk(serviceId);
			if (!service) throw new Error('No se encontró el servicio.');

			service.name = serviceName;
			await service.save();

			if (characteristicId && characteristicId.length > 0) {
				const currentCharacteristics = await mandatoryCharacteristicModel.findAll({
					where: { serviceId }
				});

				const currentIds = currentCharacteristics.map((item) => item.characteristicId);

				const toRemove = currentIds.filter((id) => !characteristicId.includes(id));
				const toAdd = characteristicId.filter((id) => !currentIds.includes(id));

				if (toRemove.length > 0) {
					await mandatoryCharacteristicModel.destroy({
						where: {
							serviceId,
							characteristicId: toRemove
						},
						force: true
					});
				}

				if (toAdd.length > 0) {
					const mandatoryRecords = toAdd.map((id) => ({
						serviceId,
						characteristicId: id
					}));
					await mandatoryCharacteristicModel.bulkCreate(mandatoryRecords);
				}
			} else {
				await mandatoryCharacteristicModel.destroy({ where: { serviceId }, force: true });
			}

			return service;
		} catch (error) {
			throw new Error(`Error al actualizar el tipo de arte y sus servicios: ${error.message}`);
		}
	}

	async deleteArtService(serviceId) {
		try {
			const service = await serviceModel.findByPk(serviceId);
			if (!service) throw new Error('No se encontró el servicio.');

			await mandatoryCharacteristicModel.destroy({ where: { serviceId } });

			await serviceModel.destroy({
				where: { id: serviceId }
			});

			return service;
		} catch (error) {
			throw new Error(`Error al eliminar el servicio: ${error.message}`);
		}
	}
}

module.exports = ArtistServiceServices;
