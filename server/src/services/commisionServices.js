const commisionModel = require('../models/match/commisionModel'); // Ajusta según la ubicación del modelo
const artistCommisionModel = require('../models/match/artistCommisionModel.js'); // Ajusta según la ubicación del modelo
const { validateParams } = require('../utils/index.js');

class CommisionServices {
  // Obtener todas las comisiones
  async getAll() {
    try {
      const commisions = await commisionModel.findAll({
        order: [
          ['isActive', 'DESC'],
          ['createdAt', 'DESC']
        ]
      });
      return commisions;
    } catch (error) {
      throw new Error(`Error al obtener las comisiones: ${error.message}`);
    }
  }
  async getAllArtist() {
    try {
      const commisions = await artistCommisionModel.findAll({
        order: [
          ['isActive', 'DESC'],
          ['createdAt', 'DESC']
        ]
      });
      return commisions;
    } catch (error) {
      throw new Error(`Error al obtener las comisiones: ${error.message}`);
    }
  }

  // Obtener una comisión activa por su ID
  async getActive() {
    try {
      const commision = await commisionModel.findOne({
        where: { isActive: true }
      });

      if (!commision) {
        throw new Error('No se encontró una comisión activa.');
      }

      return commision;
    } catch (error) {
      throw new Error(`Error al obtener la comisión activa: ${error.message}`);
    }
  }
  // Obtener una comisión activa por su ID
  async getArtistActive() {
    try {
      const commision = await artistCommisionModel.findOne({
        where: { isActive: true }
      });

      if (!commision) {
        throw new Error('No se encontró una comisión del artista activa.');
      }

      return commision;
    } catch (error) {
      throw new Error(`Error al obtener la comisión activa: ${error.message}`);
    }
  }

  // Cambiar el estado activo de una comisión
  async active(commisionId, isActive) {
    try {
      const commision = await commisionModel.findByPk(commisionId);
      if (!commision) throw new Error('No se encontró la comisión.');

      if (isActive) {
        await commisionModel.update({ isActive: false }, { where: { isActive: true } });
      }

      commision.isActive = isActive;
      await commision.save();
      return commision;
    } catch (error) {
      throw new Error(`Error al cambiar el estado de la comisión: ${error.message}`);
    }
  }

  async changeStatus(commisionId, isActive) {
    try {
      const commision = await commisionModel.findByPk(commisionId);
      if (!commision) throw new Error('No se encontró la comisión.');

      if (isActive) {
        const existingActiveCommision = await commisionModel.findOne({ where: { isActive: true } });

        if (existingActiveCommision)
          throw new Error(`No se puede activar la comisión. Ya existe una comisión activada.`);

        commision.isActive = true;
        await commision.save();
      } else {
        commision.isActive = false;
        await commision.save();
      }

      return commision;
    } catch (error) {
      throw new Error(`Error al cambiar el estado de la comisión: ${error.message}`);
    }
  }

  async update(commisionId, body) {
    try {
      const commision = await commisionModel.findByPk(commisionId);

      if (!commision) throw new Error('No se encontró la comisión.');

      await commision.update(body);

      return commision;
    } catch (error) {
      throw new Error(`Error al actualizar la comisión: ${error.message}`);
    }
  }

  async create(body) {
    try {
      const validation = validateParams.validateFormData(body);
      if (!validation.valid) throw new Error(`${validation.error}`);
      const changeAll = await commisionModel.findAll();
      changeAll.forEach((commision) => {
        commision.isActive = false;
        commision.save();
      });
      const newCommision = await commisionModel.create(body);
      return newCommision;
    } catch (error) {
      throw new Error(`Error al crear la comisión: ${error.message}`);
    }
  }
  async createArtist(body) {
    try {
      const validation = validateParams.validateFormData(body);
      if (!validation.valid) throw new Error(`${validation.error}`);
      const changeAll = await artistCommisionModel.findAll();
      changeAll.forEach((commision) => {
        commision.isActive = false;
        commision.save();
      });
      const newCommision = await artistCommisionModel.create(body);
      return newCommision;
    } catch (error) {
      throw new Error(`Error al crear la comisión: ${error.message}`);
    }
  }
}

module.exports = CommisionServices;
