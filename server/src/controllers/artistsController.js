const { ApplicantService } = require('../services/index.js');
const { http } = require('../utils/index');
const services = new ApplicantService();

async function allApplicantArtist(req, res, next) {
  try {
    const requirementId = parseInt(req.params.requirementId);
    const applicants = await services.allApplicant(requirementId);
    if (applicants.length > 0) {
      return http.sendOk(res, `Postulantes encontradas`, applicants);
    } else {
      return http.sendOk(res, `No se encontraoron Postulantes`, applicants);
    }
  } catch (error) {
    next(error);
  }
}
async function listPublicArtists(req, res, next) {
  try {
    const artists = await services.listPublicArtists();
    return http.sendOk(res, 'Directorio de artistas', artists);
  } catch (error) {
    next(error);
  }
}
async function getApplicantArtist(req, res, next) {
  try {
    const artistId = parseInt(req.params.artistId);
    const applicant = await services.getApplicant(artistId);
    if (applicant.length) {
      return http.sendOk(res, `Requerimientos del postulante encontrados`, applicant);
    } else {
      return http.sendOk(res, `el postulante no tiene requerimientos alcanzados`, applicant);
    }
  } catch (error) {
    next(error);
  }
}
async function getMatchesArtist(req, res, next) {
  try {
    const artistId = parseInt(req.params.artistId);
    const applicant = await services.getMatches(artistId);
    if (applicant.length) {
      return http.sendOk(res, `Requerimientos del postulante encontrados`, applicant);
    } else {
      return http.sendOk(res, `el postulante no tiene requerimientos alcanzados`, applicant);
    }
  } catch (error) {
    next(error);
  }
}
async function getIsMatch(req, res, next) {
  try {
    const requirementId = parseInt(req.params.requirementId);
    const artistId = parseInt(req.params.artistId);
    const applicant = await services.getIsMatch(requirementId, artistId);
    if (applicant.length) {
      return http.sendOk(res, `Requerimientos del postulante encontrados`, applicant);
    } else {
      return http.sendOk(res, `el postulante no tiene requerimientos alcanzados`, applicant);
    }
  } catch (error) {
    next(error);
  }
}

async function createMatchArtist(req, res, next) {
  try {
    const artistId = parseInt(req.params.artistId);
    const requirementId = req.body.requirementId;
    const updatedApplicant = await services.createMatch(artistId, requirementId);
    if (updatedApplicant) {
      return http.sendOk(res, `Match Applicado con exito`, updatedApplicant);
    } else {
      return http.badRequest(res, `Error al realizar el match con el artista.`);
    }
  } catch (error) {
    next(error);
  }
}

async function getOneArtist(req, res, next) {
  try {
    const { uid } = req.params;
    const artistProfile = await services.getOne(uid);
    if (artistProfile) {
      return http.sendOk(res, `Perfil artista`, artistProfile);
    } else {
      return http.badRequest(res, `Error al obtneer el perfil de artista.`);
    }
  } catch (error) {
    next(error);
  }
}

async function getOneArtistbyProfileId(req, res, next) {
  try {
    const { profileId } = req.params;
    const artistProfile = await services.getOneById(profileId);
    if (artistProfile) {
      return http.sendOk(res, `Perfil artista`, artistProfile);
    } else {
      return http.badRequest(res, `Error al obtneer el perfil de artista.`);
    }
  } catch (error) {
    next(error);
  }
}
async function updateArtist(req, res, next) {
  try {
    const { id } = req.params;
    const data = req.body;

    const artistProfile = await services.updateArtist({ id, data });
    if (artistProfile) {
      return http.sendOk(res, `Perfil artista`, artistProfile);
    } else {
      return http.badRequest(res, `Error al actualizar el perfil de artista.`);
    }
  } catch (error) {
    next(error);
  }
}

async function createApplicantArtist(req, res, next) {
  try {
    const body = req.body;
    const newApplicant = await services.createApplicant(body);
    if (newApplicant) {
      return http.sendOk(res, `Postulación creada con exito`, newApplicant);
    } else {
      return http.badRequest(res, `Error al postular al requerimiento.`);
    }
  } catch (error) {
    next(error);
  }
}

async function deleteApplicantArtist(req, res, next) {
  try {
    const applicantId = parseInt(req.params.applicantId);
    const applicants = await services.deleteApplicant(applicantId);
    if (applicants) {
      return http.sendOk204(res, `postulacion eliminada con exito`);
    } else {
      return http.sendOk(res, `Error al eliminar la postulación.`);
    }
  } catch (error) {
    next(error);
  }
}

async function myTransaction(req, res, next) {
  try {
    const artistId = parseInt(req.params.artistId);
    const transactions = await services.allTransactions(artistId);
    if (transactions.length > 0) {
      return http.sendOk(res, `Transacciones encontradas`, transactions);
    } else {
      return http.sendOk(res, `No se encontraoron Transacciones`, transactions);
    }
  } catch (error) {
    next(error);
  }
}

module.exports = {
  allApplicantArtist,
  listPublicArtists,
  getApplicantArtist,
  createApplicantArtist,
  createMatchArtist,
  deleteApplicantArtist,
  myTransaction,
  getOneArtist,
  updateArtist,
  getOneArtistbyProfileId,
  getMatchesArtist,
  getIsMatch
};
