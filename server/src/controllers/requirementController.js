const { requirementServices } = require('../services/index.js');
const { http } = require('../utils/index');
const services = new requirementServices();

async function getAllRequirements(req, res, next) {
  try {
    const Requirements = await services.getAll();
    if (Requirements.length > 0) {
      return http.sendOk(res, `Requerimientos encontrados`, Requirements);
    } else {
      return http.sendOk(res, `No se encontraron Requerimientos`, Requirements);
    }
  } catch (error) {
    next(error);
  }
}
async function getAllVisibleRequirements(req, res, next) {
  try {
    const Requirements = await services.getAllVisible();
    if (Requirements.length > 0) {
      return http.sendOk(res, `Requerimientos encontrados`, Requirements);
    } else {
      return http.sendOk(res, `No se encontraron Requerimientos`, Requirements);
    }
  } catch (error) {
    next(error);
  }
}

async function getValueFilters(req, res, next) {
  try {
    const Requirements = await services.getMinAndMaxFiltersValue();
    if (Requirements.length > 0) {
      return http.sendOk(res, `Requerimientos encontrados`, Requirements);
    } else {
      return http.sendOk(res, `No se encontraron Requerimientos`, Requirements);
    }
  } catch (error) {
    next(error);
  }
}

async function getOneRequirement(req, res, next) {
  try {
    const requirementId = parseInt(req.params.requirementId);
    const Requirements = await services.getOne(requirementId);
    if (Requirements) {
      return http.sendOk(res, `Requerimiento encontrado`, Requirements);
    } else {
      return http.badRequest(res, `No se encontró el Requerimientos`);
    }
  } catch (error) {
    next(error);
  }
}

async function getPublicRequirements(req, res, next) {
  try {
    const Requirements = await services.getPublic();
    if (Requirements.length > 0) {
      return http.sendOk(res, `Requerimientos encontrados`, Requirements);
    } else {
      return http.sendOk(res, `No se encontraron Requerimientos`, Requirements);
    }
  } catch (error) {
    next(error);
  }
}
async function uploadVoucher(req, res, next) {
  try {
    const { files, matchId } = req.body;

    const Requirements = await services.uploadArtistVoucher(files, matchId);
    if (Requirements) {
      return http.sendOk(res, `Requerimientos encontrados`, Requirements);
    } else {
      return http.sendOk(res, `No se encontraron Requerimientos`, Requirements);
    }
  } catch (error) {
    next(error);
  }
}

async function getClientRequirement(req, res, next) {
  try {
    const clientId = parseInt(req.params.clientId);
    const Requirements = await services.getClient(clientId);
    if (Requirements) {
      return http.sendOk(res, `Requerimiento encontrado`, Requirements);
    } else {
      return http.badRequest(res, `No se encontró el Requerimientos`);
    }
  } catch (error) {
    next(error);
  }
}

async function changeStatusrequirement(req, res, next) {
  try {
    const requirementId = parseInt(req.params.requirementId);
    const updatedrequirement = await services.changeStatus(requirementId);
    if (updatedrequirement) {
      return http.sendOk(res, `Estado del Requerimiento Actualizado`, updatedrequirement);
    } else {
      return http.badRequest(res, `Error al actualizar el estado.`);
    }
  } catch (error) {
    next(error);
  }
}

async function updaterequirement(req, res, next) {
  try {
    const requirementId = parseInt(req.params.requirementId);
    const body = req.body;
    const updatedrequirement = await services.update(requirementId, body);
    if (updatedrequirement) {
      return http.sendOk(res, `Requerimiento Actualizado`, updatedrequirement);
    } else {
      return http.badRequest(res, `Error al actualizar.`);
    }
  } catch (error) {
    next(error);
  }
}

async function createRequirement(req, res, next) {
  try {
    const body = req.body;
    const newrequirement = await services.create(body);
    if (newrequirement) {
      return http.sendOk(res, `Requerimiento Creado con exito`, newrequirement);
    } else {
      return http.badRequest(res, `Error al crear.`);
    }
  } catch (error) {
    next(error);
  }
}
async function editRequirement(req, res, next) {
  try {
    const body = req.body;
    const { requirementId } = req.params;
    const newrequirement = await services.update(requirementId, body);
    if (newrequirement) {
      return http.sendOk(res, `Requerimiento Creado con exito`, newrequirement);
    } else {
      return http.badRequest(res, `Error al crear.`);
    }
  } catch (error) {
    next(error);
  }
}

async function createQuestion(req, res, next) {
  try {
    const body = req.body;
    const newQuestion = await services.createQuest(body);
    if (newQuestion) {
      return http.sendOk(res, `Pregunta creada con exito`, newQuestion);
    } else {
      return http.badRequest(res, `Error al crear la pregunta del requerimiento.`);
    }
  } catch (error) {
    next(error);
  }
}

async function createAnswer(req, res, next) {
  try {
    const body = req.body;
    const newrequirement = await services.createAns(body);
    if (newrequirement) {
      return http.sendOk(res, `Respuesta creada con exito`, newrequirement);
    } else {
      return http.badRequest(res, `Error al crear la respuesta al requerimiento.`);
    }
  } catch (error) {
    next(error);
  }
}
async function updateAnswer(req, res, next) {
  try {
    const { answerId } = req.params;
    const body = req.body;
    const newrequirement = await services.updateAns(body, answerId);
    if (newrequirement) {
      return http.sendOk(res, `Respuesta creada con exito`, newrequirement);
    } else {
      return http.badRequest(res, `Error al crear la respuesta al requerimiento.`);
    }
  } catch (error) {
    next(error);
  }
}

async function deleteRequirement(req, res, next) {
  try {
    const requirementId = parseInt(req.params.requirementId);
    const DeleteRequirement = await services.delete(requirementId);
    if (DeleteRequirement) {
      return http.sendOk204(res, `Requerimiento Eliminado`);
    } else {
      return http.badRequest(res, `Error al eliminar.`);
    }
  } catch (error) {
    next(error);
  }
}

async function createReportRequirement(req, res, next) {
  try {
    const body = req.body;
    const newReport = await services.createReport(body);
    if (newReport) {
      return http.sendOk(res, `Reporte creado`, newReport);
    } else {
      return http.badRequest(res, `Error al crear el reporte.`);
    }
  } catch (error) {
    next(error);
  }
}

async function getAllReports(req, res, next) {
  try {
    const reports = await services.allReports();
    if (reports.length > 0) {
      return http.sendOk(res, `reportes encontrados`, reports);
    } else {
      return http.sendOk(res, `No se encontraron reportes`, reports);
    }
  } catch (error) {
    next(error);
  }
}

async function getOneReport(req, res, next) {
  try {
    const reportId = parseInt(req.params.reportId);
    const reports = await services.oneReport(reportId);
    if (reports) {
      return http.sendOk(res, `reportes encontrados`, reports);
    } else {
      return http.badRequest(res, `No se encontraron reportes`);
    }
  } catch (error) {
    next(error);
  }
}

async function updateReport(req, res, next) {
  try {
    const reportId = parseInt(req.params.reportId);
    const body = req.body;
    const updateReport = await services.aprovedOrRejected(reportId, body);
    if (updateReport) {
      return http.sendOk(res, `Reporte Actualizado`, updateReport);
    } else {
      return http.badRequest(res, `Error al actualizar.`);
    }
  } catch (error) {
    next(error);
  }
}
async function getReceivedPaids(req, res, next) {
  try {
    const updateReport = await services.getReceivePaids();
    if (updateReport) {
      return http.sendOk(res, `Pagos realizados encontrados`, updateReport);
    } else {
      return http.badRequest(res, `Error al buscar pagos realizados.`);
    }
  } catch (error) {
    next(error);
  }
}
async function getPendingPaids(req, res, next) {
  try {
    const updateReport = await services.getPendingsPaids();
    if (updateReport) {
      return http.sendOk(res, `Pagos pendientes encontrados`, updateReport);
    } else {
      return http.badRequest(res, `Error al encontrar pagos pendientes.`);
    }
  } catch (error) {
    next(error);
  }
}

async function getRealizedPaids(req, res, next) {
  try {
    const updateReport = await services.getDonePaids();
    if (updateReport) {
      return http.sendOk(res, `Pagos realizados encotrados`, updateReport);
    } else {
      return http.badRequest(res, `Error al encontrar pagos realizados.`);
    }
  } catch (error) {
    next(error);
  }
}

async function getPaymentResume(req, res, next) {
  try {
    const { requirementId, artistId, clientId } = req.params;
    const updateReport = await services.getResume(requirementId, artistId, clientId);
    if (updateReport) {
      return http.sendOk(res, `Resumen encontrado`, updateReport);
    } else {
      return http.badRequest(res, `Error al buscar resumen de pago.`);
    }
  } catch (error) {
    next(error);
  }
}

async function getAdminStatistics(req, res, next) {
  try {
    const updateReport = await services.getAdminStatistics();
    if (updateReport) {
      return http.sendOk(res, `Resumen encontrado`, updateReport);
    } else {
      return http.badRequest(res, `Error al buscar resumen de pago.`);
    }
  } catch (error) {
    next(error);
  }
}
async function getArtistPayments(req, res, next) {
  try {
    const { artistId } = req.params;
    const updateReport = await services.getArtistOwnPayments(artistId);
    if (updateReport) {
      return http.sendOk(res, `Pagos encontrado`, updateReport);
    } else {
      return http.badRequest(res, `Error al buscar los pagos.`);
    }
  } catch (error) {
    next(error);
  }
}
async function getClientPayments(req, res, next) {
  try {
    const { clientId } = req.params;
    const updateReport = await services.getClientOwnPayments(clientId);
    if (updateReport) {
      return http.sendOk(res, `Pagos encontrado`, updateReport);
    } else {
      return http.badRequest(res, `Error al buscar los pago.s`);
    }
  } catch (error) {
    next(error);
  }
}
async function requirementWasAwarded(req, res, next) {
  try {
    const { requirementId } = req.params;
    const updateReport = await services.isAwarded(requirementId);
    return http.sendOk(res, `Pagos encontrado`, updateReport);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  uploadVoucher,
  requirementWasAwarded,
  getArtistPayments,
  getClientPayments,
  getAdminStatistics,
  getAllRequirements,
  getValueFilters,
  updaterequirement,
  createRequirement,
  changeStatusrequirement,
  getOneRequirement,
  getPublicRequirements,
  getClientRequirement,
  createQuestion,
  createAnswer,
  deleteRequirement,
  createReportRequirement,
  getAllReports,
  getOneReport,
  updateReport,
  updateAnswer,
  getAllVisibleRequirements,
  getReceivedPaids,
  getPendingPaids,
  getRealizedPaids,
  getPaymentResume,
  editRequirement
};
