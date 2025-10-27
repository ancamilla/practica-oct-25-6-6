const { commisionServices } = require('../services/index.js');
const { http } = require('../utils/index');
const services = new commisionServices();

async function getAllCommisions(req, res, next) {
  try {
    const commisions = await services.getAll();
    if (commisions.length > 0) {
      return http.sendOk(res, `Comisiones encontradas`, commisions);
    } else {
      return http.sendOk(res, `No se encontraoron Comisiones`, commisions);
    }
  } catch (error) {
    next(error);
  }
}

async function getAllArtistCommisions(req, res, next) {
  try {
    const commisions = await services.getAllArtist();
    if (commisions.length > 0) {
      return http.sendOk(res, `Comisiones encontradas`, commisions);
    } else {
      return http.sendOk(res, `No se encontraoron Comisiones`, commisions);
    }
  } catch (error) {
    next(error);
  }
}

async function getArtistsActiveCommision(req, res, next) {
  try {
    const commision = await services.getArtistActive();
    if (commision) {
      return http.sendOk(res, `Comision Activa`, commision);
    } else {
      return http.badRequest(res, `Error al encontrar Comision activa`);
    }
  } catch (error) {
    next(error);
  }
}

async function getActiveCommision(req, res, next) {
  try {
    const commision = await services.getActive();
    if (commision) {
      return http.sendOk(res, `Comision Activa`, commision);
    } else {
      return http.badRequest(res, `Error al encontrar Comision activa`);
    }
  } catch (error) {
    next(error);
  }
}

async function activeCommision(req, res, next) {
  try {
    const { commisionId } = req.params;
    const { isActive } = req.body;
    const updatedCommision = await services.active(commisionId, isActive);
    if (updatedCommision) {
      return http.sendOk(res, `Estado de la comision Actualizado`, updatedCommision);
    } else {
      return http.badRequest(res, `Error al actualizar el estado.`);
    }
  } catch (error) {
    next(error);
  }
}

async function changeStatusCommision(req, res, next) {
  try {
    const { commisionId } = req.params;
    const { isActive } = req.body;
    const updatedCommision = await services.changeStatus(commisionId, isActive);
    if (updatedCommision) {
      return http.sendOk(res, `Estado de la comision Actualizado`, updatedCommision);
    } else {
      return http.badRequest(res, `Error al actualizar el estado.`);
    }
  } catch (error) {
    next(error);
  }
}

async function updateCommision(req, res, next) {
  try {
    const { commisionId } = req.params;
    const body = req.body;
    const updatedCommision = await services.update(commisionId, body);
    if (updatedCommision) {
      return http.sendOk(res, `Comision Actualizada`, updatedCommision);
    } else {
      return http.badRequest(res, `Error al actualizar.`);
    }
  } catch (error) {
    next(error);
  }
}

async function createComission(req, res, next) {
  try {
    const body = req.body;
    const newCommision = await services.create(body);
    if (newCommision) {
      return http.sendOk(res, `Comision Creada con exito`, newCommision);
    } else {
      return http.badRequest(res, `Error al crear.`);
    }
  } catch (error) {
    next(error);
  }
}
async function createArtistComission(req, res, next) {
  try {
    const body = req.body;
    const newCommision = await services.createArtist(body);
    if (newCommision) {
      return http.sendOk(res, `Comision Creada con exito`, newCommision);
    } else {
      return http.badRequest(res, `Error al crear.`);
    }
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllCommisions,
  getAllArtistCommisions,
  getArtistsActiveCommision,
  getActiveCommision,
  activeCommision,
  updateCommision,
  createComission,
  changeStatusCommision,
  createArtistComission
};
