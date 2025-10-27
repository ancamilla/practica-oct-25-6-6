const RoleServices = require('../services/profileServices.js');
const { http } = require('../utils/index');

const services = new RoleServices();

async function getAllProfiles(req, res, next) {
  try {
    const allProfiles = await services.getAll();
    if (allProfiles.length === 0) {
      return http.sendOk(res, `No se encontraron perfiles`, allProfiles);
    } else {
      return http.sendOk(res, `${allProfiles.length} perfiles Encontrados`, allProfiles);
    }
  } catch (error) {
    next(error);
  }
}

async function getAllStatus(req, res, next) {
  try {
    const allStatus = await services.getStatus();
    if (allStatus.length === 0) {
      return http.sendOk(res, `No se encontraron Estados`, allStatus);
    } else {
      return http.sendOk(res, `Estados Encontrados`, allStatus);
    }
  } catch (error) {
    next(error);
  }
}

async function getSingleProfile(req, res, next) {
  try {
    const { profileId, typeId } = req.params;
    const getSinglePro = await services.getSingle(parseInt(profileId), parseInt(typeId));
    if (!getSinglePro) {
      return http.badRequest(res, `Perfil no encontrdo`);
    } else {
      return http.sendOk(res, 'Perfil encontrado', getSinglePro);
    }
  } catch (error) {
    next(error);
  }
}

async function getcheckUser(req, res, next) {
  try {
    const { uid } = req.params;
    const checkUser = await services.check(uid);
    return http.sendOk(res, 'Perfil ', checkUser);
  } catch (error) {
    next(error);
  }
}

async function getcheckAdminUser(req, res, next) {
  try {
    const { email } = req.params;
    const checkUser = await services.checkAdmin(email);
    return http.sendOk(res, 'Perfil ', checkUser);
  } catch (error) {
    next(error);
  }
}

async function getArtistId(req, res, next) {
  try {
    const { profileId } = req.params;
    const checkUser = await services.getArtistId(profileId);
    return http.sendOk(res, 'Perfil ', checkUser);
  } catch (error) {
    next(error);
  }
}

async function createPerfilType(req, res, next) {
  try {
    const typeId = parseInt(req.params.typeId);
    const body = req.body;
    const profileType = await services.createPerfilType(body, typeId);
    if (profileType) {
      return http.sendOk(res, 'Tipo de perfil Creado.', profileType);
    } else {
      return http.badRequest(res, `No se pudo crear el tipo para este perfil.`);
    }
  } catch (error) {
    next(error);
  }
}

async function registerProfileBasic(req, res, next) {
  try {
    const body = req.body;
    const createdProfile = await services.createBasicProfile(body, res);
    if (!createdProfile) {
      return http.badRequest(res, `no se pudo crear el perfil`);
    } else {
      return http.create201(res, 'Perfil creado con exito', createdProfile);
    }
  } catch (error) {
    next(error);
  }
}

async function registerProfileRS(req, res, next) {
  try {
    const body = req.body;
    const createdProfile = await services.createBasicProfileRS(body);
    if (!createdProfile) {
      return http.badRequest(res, `no se pudo crear el perfil`);
    } else {
      return http.create201(res, 'Perfil creado con exito', createdProfile);
    }
  } catch (error) {
    next(error);
  }
}

async function registerProfileByProvider(req, res, next) {
  try {
    const { uid, name, provider } = req.body;
    const createdProfile = await services.createBasicProfileByProvider({ uid, name, provider });
    if (!createdProfile) {
      return http.badRequest(res, `no se pudo crear el perfil`);
    } else {
      return http.create201(res, 'Perfil creado con exito', createdProfile);
    }
  } catch (error) {
    next(error);
  }
}

async function sendInvitation(req, res, next) {
  try {
    const body = req.body;
    const sendInvitation = await services.createAdminInvitation(body);
    if (!sendInvitation) {
      return http.badRequest(res, `No se puedo realizar la invitacion`);
    } else {
      return http.create201(res, 'Invitacion realizada con exito', sendInvitation);
    }
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const body = req.body;
    const user = await services.loginAccess(body);
    if (!user) {
      return http.badRequest(res, `No se pudo iniciar sesión`);
    } else {
      return http.sendOk(res, 'Inicio de sesión exitoso', user);
    }
  } catch (error) {
    next(error);
  }
}

async function loginRS(req, res, next) {
  try {
    const body = req.body;
    const user = await services.loginAccessRS(body);
    if (!user) {
      return http.badRequest(res, `No se pudo iniciar sesión`);
    } else {
      return http.sendOk(res, 'Inicio de sesión exitoso', user);
    }
  } catch (error) {
    next(error);
  }
}
async function loginAdminInvitation(req, res, next) {
  try {
    const body = req.body;
    const user = await services.loginInvitation(body);
    if (!user) {
      return http.badRequest(res, `No se pudo iniciar sesión`);
    } else {
      return http.sendOk(res, 'Inicio de sesión exitoso', user);
    }
  } catch (error) {
    next(error);
  }
}

async function getAllProfileType(req, res, next) {
  try {
    const typeId = parseInt(req.params.typeId);
    const profileType = await services.getProfilesType(typeId);
    if (profileType.length === 0) {
      return http.sendOk(res, `No se encontraron usuarios registrados`, profileType);
    } else {
      return http.sendOk(res, 'Usuarios encontrado', profileType);
    }
  } catch (error) {
    next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    const id = parseInt(req.params.profileId);
    const body = req.body;
    const updatedProfile = await services.update(id, body, res);
    if (!updatedProfile) {
      return http.badRequest(res, `no se pudo editar el perfil`);
    } else {
      return http.sendOk(res, 'Perfil Editado con exito', updatedProfile);
    }
  } catch (error) {
    next(error);
  }
}
async function updateClientProfile(req, res, next) {
  try {
    const id = parseInt(req.params.profileId);
    const body = req.body;
    const updatedProfile = await services.updateClient(id, body);
    if (!updatedProfile) {
      return http.badRequest(res, `no se pudo editar el perfil`);
    } else {
      return http.sendOk(res, 'Perfil Editado con exito', updatedProfile);
    }
  } catch (error) {
    next(error);
  }
}

async function updateProfileType(req, res, next) {
  try {
    const id = parseInt(req.params.userTypeId);
    const typeId = parseInt(req.params.typeId);
    const body = req.body;
    const updatedProfile = await services.updateType(id, typeId, body);
    if (!updatedProfile) {
      return http.badRequest(res, `no se pudo editar el perfil`);
    } else {
      return http.sendOk(res, 'Perfil Editado con exito', updatedProfile);
    }
  } catch (error) {
    next(error);
  }
}

async function changeStatusProfile(req, res, next) {
  try {
    const id = parseInt(req.params.profileId);
    const body = req.body;
    const updatedProfile = await services.changeStatus(id, body);
    if (!updatedProfile) {
      return http.badRequest(res, `no se pudo editar el perfil`);
    } else {
      return http.sendOk(res, 'Perfil Editado con exito', updatedProfile);
    }
  } catch (error) {
    next(error);
  }
}

async function allFeedback(req, res, next) {
  try {
    const allFeedback = await services.getAllFeedback();
    if (allFeedback.length === 0) {
      return http.sendOk(res, `No se encontraron feedbacks`, allFeedback);
    } else {
      return http.sendOk(res, `feedbacks Encontrados`, allFeedback);
    }
  } catch (error) {
    next(error);
  }
}

async function getFeedbackByProfileId(req, res, next) {
  try {
    const profileId = parseInt(req.params.profileId);
    const FeedbackProfile = await services.getFeedbackProfile(profileId);
    if (!FeedbackProfile) {
      return http.badRequest(res, `Perfil no encontrdo`);
    } else {
      return http.sendOk(res, 'Perfil con el siguiente feedback encontrado', FeedbackProfile);
    }
  } catch (error) {
    next(error);
  }
}

async function createFeedback(req, res, next) {
  try {
    const body = req.body;
    const newFeedfback = await services.newFeedback(body);
    if (!newFeedfback) {
      return http.badRequest(res, `feedbacks no creado`);
    } else {
      return http.sendOk(res, 'feedbacks creado con exito', newFeedfback);
    }
  } catch (error) {
    next(error);
  }
}

async function getAdminStatisticsData(req, res, next) {
  try {
    const body = req.body;
    const newFeedfback = await services.adminStatistics(body);
    if (!newFeedfback) {
      return http.badRequest(res, `feedbacks no creado`);
    } else {
      return http.sendOk(res, 'feedbacks creado con exito', newFeedfback);
    }
  } catch (error) {
    next(error);
  }
}

async function getAdminDashboardStatisticsData(req, res, next) {
  try {
    const body = req.body;
    const newFeedfback = await services.adminDashboardStatistics(body);
    if (!newFeedfback) {
      return http.badRequest(res, `feedbacks no creado`);
    } else {
      return http.sendOk(res, 'feedbacks creado con exito', newFeedfback);
    }
  } catch (error) {
    next(error);
  }
}

async function getClientDashboard(req, res, next) {
  try {
    const { clientId } = req.params;
    const dashboardData = await services.getClientDashboardData(clientId);
    if (!dashboardData) {
      return http.badRequest(res, `Información del dashboard no encontrada`);
    } else {
      return http.sendOk(res, 'Info de dashboard encontrada', dashboardData);
    }
  } catch (error) {
    next(error);
  }
}
async function getArtistDashboard(req, res, next) {
  try {
    const { artistId } = req.params;
    const dashboardData = await services.getArtistDashboardData(artistId);
    if (!dashboardData) {
      return http.badRequest(res, `Información del dashboard no encontrada`);
    } else {
      return http.sendOk(res, 'Info de dashboard encontrada', dashboardData);
    }
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getClientDashboard,
  getArtistDashboard,
  getAdminStatisticsData,
  getArtistId,
  getAllProfiles,
  getSingleProfile,
  registerProfileBasic,
  updateProfile,
  getAllProfileType,
  createPerfilType,
  registerProfileRS,
  login,
  loginRS,
  changeStatusProfile,
  updateProfileType,
  sendInvitation,
  getcheckUser,
  getAllStatus,
  allFeedback,
  getFeedbackByProfileId,
  createFeedback,
  updateClientProfile,
  registerProfileByProvider,
  loginAdminInvitation,
  getcheckAdminUser,
  getAdminDashboardStatisticsData
};
