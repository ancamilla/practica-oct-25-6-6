const matchServices = require('../services/matchServices');
const RequirementModel = require('../models/requirement/requirementModel.js');

const { http } = require('../utils/index');
const { v4: uuidv4 } = require('uuid');

const services = new matchServices();

async function allMatch(req, res, next) {
  try {
    const matchs = await services.all();
    if (matchs.length > 0) {
      return http.sendOk(res, `Matchs encontrados`, matchs);
    } else {
      return http.sendOk(res, `No se encontraron matchs`, matchs);
    }
  } catch (error) {
    next(error);
  }
}

async function allTransactionMatch(req, res, next) {
  try {
    const transactions = await services.allTransaction();
    if (transactions.length > 0) {
      return http.sendOk(res, `Transacciones encontrados`, transactions);
    } else {
      return http.sendOk(res, `No se encontraron Transacciones`, transactions);
    }
  } catch (error) {
    next(error);
  }
}

async function allMatchClient(req, res, next) {
  try {
    const clientId = parseInt(req.params.clientId);
    const clientMatch = await services.matchClient(clientId);
    if (clientMatch.length > 0) {
      return http.sendOk(res, `Matchs del cliente encontrados`, clientMatch);
    } else {
      return http.sendOk(res, `No se encontraron matchs para el cliente`, clientMatch);
    }
  } catch (error) {
    next(error);
  }
}

async function allMatchArtist(req, res, next) {
  try {
    const artistId = parseInt(req.params.artistId);
    const artistMatch = await services.matchArtist(artistId);
    if (artistMatch.length > 0) {
      return http.sendOk(res, `Matchs del artista encontrados`, artistMatch);
    } else {
      return http.sendOk(res, `No se encontraron matchs para el artista`, artistMatch);
    }
  } catch (error) {
    next(error);
  }
}

async function getOneMatch(req, res, next) {
  try {
    const matchId = parseInt(req.params.matchId);
    const match = await services.getOne(matchId);
    if (match) {
      return http.sendOk(res, `Match encontrado`, match);
    } else {
      return http.sendOk(res, `No se pudo encontrar el match ingeresado`, match);
    }
  } catch (error) {
    next(error);
  }
}

async function createNewMatchStatus(req, res, next) {
  try {
    const body = req.body;
    const updateMatch = await services.createNewStatus(body);
    if (updateMatch) {
      return http.sendOk(res, `Match actualizado con exito.`, updateMatch);
    } else {
      return http.badRequest(res, `Error al actualizar el match.`);
    }
  } catch (error) {
    next(error);
  }
}
async function createThirdMatchStatus(req, res, next) {
  try {
    const { matchId } = req.params;
    const { files, description } = req.body;
    const updateMatch = await services.createThirdStatus(matchId, files, description);
    if (updateMatch) {
      return http.sendOk(res, `Nuevo estado creado`, updateMatch);
    } else {
      return http.badRequest(res, `Error al crear nuevo estado.`);
    }
  } catch (error) {
    next(error);
  }
}
async function createFifthMatchStatus(req, res, next) {
  try {
    const { matchId } = req.params;
    const { files, description } = req.body;
    const updateMatch = await services.createFifthStatus(matchId, files, description);
    if (updateMatch) {
      return http.sendOk(res, `Nuevo estado creado`, updateMatch);
    } else {
      return http.badRequest(res, `Error al crear nuevo estado.`);
    }
  } catch (error) {
    next(error);
  }
}
async function updateFifthMatchStatus(req, res, next) {
  try {
    const { matchId } = req.params;
    const updateMatch = await services.updateFifthStatus(matchId);
    if (updateMatch) {
      return http.sendOk(res, `Nuevo estado creado`, updateMatch);
    } else {
      return http.badRequest(res, `Error al crear nuevo estado.`);
    }
  } catch (error) {
    next(error);
  }
}
async function createFourthMatchStatus(req, res, next) {
  try {
    const { matchId } = req.params;
    const { files, description } = req.body;
    const updateMatch = await services.createFourthStatus(matchId, files, description);
    if (updateMatch) {
      return http.sendOk(res, `Nuevo estado creado`, updateMatch);
    } else {
      return http.badRequest(res, `Error al crear nuevo estado.`);
    }
  } catch (error) {
    next(error);
  }
}
async function createSecondMatchStatus(req, res, next) {
  try {
    const { matchId } = req.params;
    const updateMatch = await services.createSecondStatus(matchId);
    if (updateMatch) {
      return http.sendOk(res, `Match actualizado con exito.`, updateMatch);
    } else {
      return http.badRequest(res, `Error al actualizar el match.`);
    }
  } catch (error) {
    next(error);
  }
}
async function createFirstMatchStatus(req, res, next) {
  try {
    const { matchId } = req.params;
    const updateMatch = await services.createFirstStatus(matchId);
    if (updateMatch) {
      return http.sendOk(res, `Match actualizado con exito.`, updateMatch);
    } else {
      return http.badRequest(res, `Error al actualizar el match.`);
    }
  } catch (error) {
    next(error);
  }
}

async function payMatch(req, res, next) {
  try {
    const matchId = parseInt(req.params.matchId);
    const body = req.body;
    const payMatch = await services.pay(matchId, body);
    if (payMatch) {
      return http.sendOk(res, `Pago realizado con exito`, payMatch);
    } else {
      return http.badRequest(res, `Error al realizar el pago del match.`);
    }
  } catch (error) {
    next(error);
  }
}

async function payArtistMatch(req, res, next) {
  try {
    const matchId = parseInt(req.params.matchId);
    const body = req.body;
    const payMatch = await services.payArtist(matchId, body);
    if (payMatch) {
      return http.sendOk(res, `Pago realizado con exito`, payMatch);
    } else {
      return http.badRequest(res, `Error al realizar el pago al artista.`);
    }
  } catch (error) {
    next(error);
  }
}

async function payReturnMatch(req, res, next) {
  try {
    const matchId = parseInt(req.params.matchId);
    const body = req.body;
    const payReturn = await services.payReturn(matchId, body);
    if (payReturn) {
      return http.sendOk(res, `Pago realizado con exito`, payReturn);
    } else {
      return http.badRequest(res, `Error al realizar la devolucion de la transacción..`);
    }
  } catch (error) {
    next(error);
  }
}

async function cancelMatch(req, res, next) {
  try {
    const matchId = parseInt(req.params.matchId);
    const body = req.body;
    const cancelMatch = await services.cancel(matchId, body);
    if (cancelMatch) {
      return http.sendOk(res, `El match ha sido cancelado.`, cancelMatch);
    } else {
      return http.badRequest(res, `Error al intentar cancelar el match.`);
    }
  } catch (error) {
    next(error);
  }
}

async function deleteMatch(req, res, next) {
  try {
    const matchId = parseInt(req.params.matchId);
    const deleteMatch = await services.delete(matchId);
    if (deleteMatch) {
      return http.sendOk204(res, `Match Eliminado con exito`);
    } else {
      return http.badRequest(res, `Error al eliminar el match.`);
    }
  } catch (error) {
    next(error);
  }
}

async function createMatch(req, res, next) {
  try {
    const { artistId, clientId, requirementId } = req.body;
    const newMatch = await services.create(artistId, clientId, requirementId);

    if (newMatch) {
      return http.sendOk(res, `Match creado con exito`, newMatch);
    } else {
      return http.badRequest(res, `Error al crear el match.`);
    }
  } catch (error) {
    next(error);
  }
}
async function getMatchWithTransaction(req, res, next) {
  try {
    const { requirementId, artistId, clientId } = req.params;
    const newMatch = await services.matchWithTransaction(requirementId, artistId, clientId);

    if (newMatch) {
      return http.sendOk(res, `Match creado con exito`, newMatch);
    } else {
      return http.badRequest(res, `Error al crear el match.`);
    }
  } catch (error) {
    next(error);
  }
}
async function deleteMatchAndTransaction(req, res, next) {
  try {
    const { matchId } = req.params;

    const newMatch = await services.deleteMatch(matchId);

    if (newMatch) {
      return http.sendOk(res, `Match eliminado con exito`, newMatch);
    } else {
      return http.badRequest(res, `Error al eliminar el match.`);
    }
  } catch (error) {
    next(error);
  }
}
async function getFullMatch(req, res, next) {
  try {
    const { matchId } = req.params;
    const newMatch = await services.fullInfoMatch(matchId);

    if (newMatch) {
      return http.sendOk(res, `Match creado con exito`, newMatch);
    } else {
      return http.badRequest(res, `Error al crear el match.`);
    }
  } catch (error) {
    next(error);
  }
}
async function sendMatchComment(req, res, next) {
  try {
    const { matchId } = req.params;
    const { comment, isClient, lastCommentNumber } = req.body;
    const newMatch = await services.createMatchComment(
      matchId,
      comment,
      isClient,
      lastCommentNumber
    );

    if (newMatch) {
      return http.sendOk(res, `Match creado con exito`, newMatch);
    } else {
      return http.badRequest(res, `Error al crear el match.`);
    }
  } catch (error) {
    next(error);
  }
}
async function undoRequest(req, res, next) {
  try {
    const { file, reason, description, isClient, profileId } = req.params;
    const newMatch = await services.sendUndoRequest(file, reason, description, isClient, profileId);

    if (newMatch) {
      return http.sendOk(res, `Match creado con exito`, newMatch);
    } else {
      return http.badRequest(res, `Error al crear el match.`);
    }
  } catch (error) {
    next(error);
  }
}
const matchModel = require('../models/match/matchModel.js');
const matchStatusDatesModel = require('../models/match/matchStatusDate.js');
const fileModel = require('../models/resource/fileModel.js');
const { validateParams } = require('../utils/index.js');
const { createFiles, ReadFiles } = require('../utils/handleFiles');
const transactionModel = require('../models/match/transactionModel.js');

const requirementModel = require('../models/requirement/requirementModel.js');
const ClientModel = require('../models/users/clientModel.js');
const ArtistModel = require('../models/users/artistModel.js');
const matchStatusModel = require('../models/match/matchStatusModel.js');
const ProfileModel = require('../models/profile/profileModel.js');
const commisionModel = require('../models/match/commisionModel.js');
const artistCommisionModel = require('../models/match/artistCommisionModel.js');
const matchConversationsModel = require('../models/match/matchConversationModel.js');
const ServiceModel = require('../models/requirement/serviceModel.js');
const ApplicantsRequirementModel = require('../models/requirement/applicantRequirementModel.js');
const { Op, where } = require('sequelize');
const { sendMatchResultsMail } = require('../utils/helpers.js');
const UndoRequest = require('../models/match/undoRequestModel.js');

class matchService {
  async all() {
    try {
      const matchs = await matchModel.findAll({
        include: [
          {
            model: matchStatusDatesModel,
            as: 'matchstatusDates', //enableStatus
            where: { enableStatus: true },
            include: [{ model: matchStatusModel, as: 'MatchStatus' }]
          },
          { model: requirementModel, as: 'requirements' },
          {
            model: ClientModel,
            as: 'clients',
            include: [{ model: ProfileModel, as: 'profiles', required: false }]
          },
          {
            model: ArtistModel,
            as: 'artists',
            include: [{ model: ProfileModel, as: 'profiles', required: false }]
          }
        ]
      });
      return matchs;
    } catch (error) {
      throw new Error(`Error al obtener los matchs: ${error.message}`);
    }
  }

  async allTransaction() {
    try {
      const checkTransaction = await transactionModel.findAll({
        include: [
          {
            model: matchModel,
            as: 'matchs',
            attributes: ['id'],
            include: [
              {
                model: requirementModel,
                as: 'requirements',
                attributes: ['id', 'name']
              },

              {
                model: matchStatusDatesModel,
                as: 'matchstatusDates',
                where: { enableStatus: true },
                attributes: ['id', 'matchStatusId'],
                include: [
                  { model: matchStatusModel, as: 'MatchStatus', attributes: ['id', 'name'] }
                ]
              },
              {
                model: ClientModel,
                as: 'clients',
                attributes: ['id'],
                include: [
                  {
                    model: ProfileModel,
                    as: 'profiles',
                    required: false,
                    attributes: ['id', 'name']
                  }
                ]
              },
              {
                model: ArtistModel,
                as: 'artists',
                attributes: ['id'],
                include: [
                  {
                    model: ProfileModel,
                    as: 'profiles',
                    required: false,
                    attributes: ['id', 'name']
                  }
                ]
              }
            ]
          },
          {
            model: commisionModel,
            as: 'commisions',
            attributes: ['id', 'percent']
          }
        ]
      });

      return checkTransaction;
    } catch (error) {
      throw new Error(`Error al obtener los matchs: ${error.message}`);
    }
  }

  async matchClient(clientId) {
    try {
      const matches = await matchModel.findAll({
        where: { clientId },
        include: [
          {
            model: matchStatusDatesModel,
            as: 'matchstatusDates',
            where: { enableStatus: true },
            include: [
              {
                model: matchStatusModel,
                as: 'MatchStatus'
              }
            ]
          },
          {
            model: transactionModel,
            as: 'transactions',
            required: false
          },
          {
            model: requirementModel,
            as: 'requirements',
            include: [{ model: ServiceModel, as: 'services' }]
          }
        ]
      });

      if (!matches) throw new Error('No se encontró el match para el requerimiento.');

      // requirmentName
      // ServiceType
      // Status
      // awardDate
      // Fecha de adjudicacion

      const formatResponse = matches.map((match) => ({
        id: match.id,
        requirementId: match.requirements.id,
        requirementName: match.requirements.name,
        serviceName: match.requirements.services.name,
        matchStatus: match.matchstatusDates[0].MatchStatus.name,
        awardDate: match.requirements.awardDate,
        estimatedTime: match.requirements.estimatedTime,
        budget: '$' + match.requirements.budget.toLocaleString('es'),
        matchId: match.id
      }));

      return formatResponse;
    } catch (error) {
      throw new Error(`Error al obtener el match: ${error.message}`);
    }
  }

  async matchArtist(artistId) {
    try {
      const matchs = await matchModel.findAll({ where: { artistId } });
      return matchs;
    } catch (error) {
      throw new Error(`Error al obtener el match para el artista: ${error.message}`);
    }
  }

  async getOne(matchId) {
    try {
      const match = await matchModel.findByPk(matchId, {
        include: [
          {
            model: matchStatusDatesModel,
            as: 'matchstatusDates',
            where: { enableStatus: true },
            include: [
              {
                model: fileModel,
                as: 'files',
                required: false
              }
            ]
          },
          {
            model: transactionModel,
            as: 'transactions',
            required: false
          },
          {
            model: requirementModel,
            as: 'requirements'
          }
        ]
      });

      if (!match) throw new Error('No se encontró el match para el requerimiento.');

      return match;
    } catch (error) {
      throw new Error(`Error al obtener el match: ${error.message}`);
    }
  }

  async createNewStatus(body) {
    try {
      const { files, ...rest } = body;
      const match = await matchModel.findByPk(rest.matchId);
      if (!match) throw new Error('No se encontró el match para cambiar el estado.');
      if (!match.sendPay) throw new Error('El requerimiento no ha sido pagado aun.');
      const validation = validateParams.validateFormData(rest);
      if (!validation.valid) throw new Error(`${validation.error}`);

      await matchStatusDatesModel.update(
        { enableStatus: false },
        { where: { matchId: rest.matchId } }
      );

      const newStatus = await matchStatusDatesModel.create({
        matchStatusId: rest.matchStatusId,
        matchId: rest.matchId,
        enableStatus: true
      });

      await createFiles(files, 2, newStatus.id);

      return newStatus;
    } catch (error) {
      throw new Error(`Error al crear el estado del match: ${error.message}`);
    }
  }

  async pay(matchId, body) {
    const { transactionStatusId } = body;
    const match = await matchModel.findByPk(matchId, {
      include: [
        {
          model: requirementModel,
          as: 'requirements'
        }
      ]
    });
    if (!match) throw new Error('No se encontró el match.');

    const checkTransaction = await transactionModel.findOne({
      where: { matchId: matchId },
      include: [{ model: commisionModel, as: 'commisions' }]
    });
    const mountCommision = match.requirements.budget * (checkTransaction.commisions.percent / 100);
    const mountArtist = match.requirements.budget - mountCommision;
    const updateTransaction = await checkTransaction.update({
      transactionStatusId,
      payType: 1,
      mountCommision,
      mountArtist,
      isReturn: false
    });

    const updateMatch = await match.update({
      sendPay: true
    });

    // TODO: enviar correo a al seleccionado
    return { updateMatch, updateTransaction };
  }

  async payReturn(matchId, body) {
    const { transactionStatusId } = body;
    const match = await matchModel.findByPk(matchId, {
      include: [
        {
          model: requirementModel,
          as: 'requirements'
        }
      ]
    });
    if (!match) throw new Error('No se encontró el match.');

    const checkTransaction = await transactionModel.findOne({
      where: { matchId: matchId },
      include: [{ model: commisionModel, as: 'commisions' }]
    });
    const createTransaction = await transactionModel.create({
      transactionStatusId,
      payType: 2,
      isReturn: true,
      isPayArtist: false,
      matchId,
      commisionId: checkTransaction.commisions.id
    });

    const updateMatch = await match.update({
      sendPay: true
    });

    // TODO: enviar correo a al seleccionado
    return { updateMatch, createTransaction };
  }

  async payArtist(matchId, body) {
    const { transactionStatusId } = body;
    const match = await matchModel.findByPk(matchId, {
      include: [
        {
          model: requirementModel,
          as: 'requirements',
          include: [{ model: commisionModel, as: 'commisions' }]
        }
      ]
    });
    if (!match) throw new Error('No se encontró el match.');

    const mountCommision =
      match.requirements.budget * (match.requirements.commisions.percent / 100);
    const mountArtist = match.requirements.budget - mountCommision;
    const createTransaction = await transactionModel.create({
      transactionStatusId,
      payType: 2,
      mountArtist,
      isReturn: false,
      isPayArtist: true,
      matchId,
      commisionId: match.requirements.commisions.id
    });
    // TODO: enviar correo a al seleccionado
    return createTransaction;
  }

  async cancel(matchId, statusCancel) {
    //  TODO: por definir
    return true;
  }

  async delete(matchId) {
    try {
      const checkMatch = await matchModel.findByPk(matchId);
      if (!checkMatch) throw new Error(`No se encontró el match que desea eliminar.`);
      const deleteMatch = await checkMatch.destroy();
      return deleteMatch;
    } catch (error) {
      throw new Error(`Error al eliminar el match: ${error.message}`);
    }
  }

  async create(artistId, clientId, requirementId) {
    try {
      const checkRequirement = await requirementModel.findByPk(requirementId);
      if (!checkRequirement) throw new Error(`No se encontró el requerimiento asociado.`);

      await checkRequirement.update({ requirementStatusId: 3 });

      const artist = await ProfileModel.findByPk(artistId, {
        include: [
          {
            model: ArtistModel,
            as: 'artists'
          }
        ]
      });
      if (!artist) throw new Error(`No se encontró el artista asociado.`);

      const client = await ProfileModel.findByPk(clientId, {
        include: [
          {
            model: ClientModel,
            as: 'clients'
          }
        ]
      });
      if (!client) throw new Error(`No se encontró el cliente asociado.`);

      const newMatch = await matchModel.create({
        artistId: artist.artists[0].id,
        clientId: client.clients[0].id,
        requirementId
      });

      const artistCommision = await artistCommisionModel.findOne({ where: { isActive: true } });
      const clientCommision = await commisionModel.findOne({ where: { isActive: true } });

      const clientPercent = parseFloat(clientCommision.percent); // Convertir a número decimal
      const artistPercent = parseFloat(artistCommision.percent); // Convertir a número decimal
      const budget = parseInt(checkRequirement.budget); // Convertir a entero
      const clientCommisionAmount = Math.floor((budget * clientPercent) / 100); // Redondear hacia abajo
      const clientAmount = budget + clientCommisionAmount;

      const artistCommisionAmount = Math.floor((budget * artistPercent) / 100); // Redondear hacia abajo
      const artistAmount = budget - artistCommisionAmount;

      await transactionModel.create({
        matchId: newMatch.id,
        transactionStatusId: 1,
        clientCommisionId: clientCommision.id,
        clientCommisionAmount: clientCommisionAmount,
        clientAmount: clientAmount,
        artistCommisionId: artistCommision.id,
        artistCommisionAmount: artistCommisionAmount,
        artistAmount: artistAmount,
        payType: 1,
        clientPaymentDay: new Date()
      });

      const NoSelectedApplicants = await ApplicantsRequirementModel.findAll({
        where: {
          requirementId,
          artistId: { [Op.ne]: artist.artists[0].id } // Excluir el artista seleccionado
        },
        include: [
          { model: ArtistModel, as: 'artists', include: [{ model: ProfileModel, as: 'profiles' }] }
        ]
      });
      // extraer nombre y correos estan en ApplicantsRequirementModel.artists.profiles.name y ApplicantsRequirementModel.artists.profiles.email

      // Actualizar el estado de los no seleccionados a applicantStatusId = 3
      await ApplicantsRequirementModel.update(
        { applicantStatusId: 3 },
        {
          where: {
            requirementId,
            artistId: { [Op.ne]: artist.artists[0].id }
          }
        }
      );

      // Obtener el aplicante seleccionado
      const SelectedApplicant = await ApplicantsRequirementModel.findOne({
        where: { requirementId, artistId: artist.artists[0].id },
        include: [
          { model: ArtistModel, as: 'artists', include: [{ model: ProfileModel, as: 'profiles' }] }
        ]
      });

      const requirement = await requirementModel.findByPk(requirementId);

      const requirementName = requirement.name;
      const matchId = newMatch.id;
      const clientData = { clientName: client.name, clientEmail: client.email };
      const artistSelected = {
        ArtistName: SelectedApplicant.artists.profiles.name,
        ArtistEmail: SelectedApplicant.artists.profiles.email
      };
      const noSelectedArtists = NoSelectedApplicants.map((applicant) => ({
        ArtistName: applicant.artists?.profiles?.name || 'Sin nombre',
        ArtistEmail: applicant.artists?.profiles?.email || 'Sin correo'
      }));

      await sendMatchResultsMail(
        artistSelected,
        noSelectedArtists,
        clientData,
        requirementName,
        matchId
      );

      // Si hay un seleccionado, actualizar su estado a applicantStatusId = 2
      if (SelectedApplicant) {
        await SelectedApplicant.update({ applicantStatusId: 2 });
      }

      return { matchId: newMatch.id };
    } catch (error) {
      throw new Error(`Error al crear el match: ${error.message}`);
    }
  }
  async createFirstStatus(matchId) {
    try {
      const match = await matchModel.findByPk(matchId);
      if (!match) throw new Error('No se encontró el match para cambiar el estado.');

      const requirement = await requirementModel.findByPk(match.requirementId);

      await requirement.update({
        isVisible: false,
        requirementStatusId: 3
      });

      await match.update({
        clientPaid: true
      });
      const newStatus = await matchStatusDatesModel.create({
        matchStatusId: 1,
        matchId: matchId,
        enableStatus: true
      });

      return newStatus;
    } catch (error) {
      throw new Error(`Error al crear el estado del match: ${error.message}`);
    }
  }

  async createFifthStatus(matchId, files, description) {
    try {
      const match = await matchModel.findByPk(matchId);
      if (!match) throw new Error('No se encontró el match para cambiar el estado.');

      const updateStatus = await matchStatusDatesModel.findOne({
        where: { matchId: matchId, matchStatusId: 4 }
      });

      await updateStatus.update({ enableStatus: false, description });
      await createFiles(files, 2, updateStatus.id);

      const newStatus = await matchStatusDatesModel.create({
        description: description,
        matchStatusId: 5,
        matchId: matchId,
        enableStatus: true
      });

      return newStatus;
    } catch (error) {
      throw new Error(`Error al crear el estado del match: ${error.message}`);
    }
  }
  async updateFifthStatus(matchId) {
    try {
      const match = await matchModel.findByPk(matchId);
      if (!match) throw new Error('No se encontró el match para cambiar el estado.');

      const updateStatus = await matchStatusDatesModel.findOne({
        where: { matchId: matchId, matchStatusId: 5 }
      });

      await updateStatus.update({ enableStatus: false });
      const transaction = await transactionModel.findOne({ where: { matchId } });

      const newStatus = await matchStatusDatesModel.create({
        description: null,
        matchStatusId: 6,
        matchId: matchId,
        enableStatus: true
      });

      await transaction.update({ AdminPendingToPaid: true });
      await match.update({ closed: true });
      await updateStatus.update({ enableStatus: true, receiveCheck: true });

      return newStatus;
    } catch (error) {
      throw new Error(`Error al crear el estado del match: ${error.message}`);
    }
  }
  async createFourthStatus(matchId, files, description) {
    try {
      const match = await matchModel.findByPk(matchId);
      if (!match) throw new Error('No se encontró el match para cambiar el estado.');

      const updateStatus = await matchStatusDatesModel.findOne({
        where: { matchId: matchId, matchStatusId: 3 }
      });

      await updateStatus.update({ enableStatus: false, description });
      await createFiles(files, 2, updateStatus.id);

      const newStatus = await matchStatusDatesModel.create({
        description: null,
        matchStatusId: 4,
        matchId: matchId,
        enableStatus: true
      });

      return newStatus;
    } catch (error) {
      throw new Error(`Error al crear el estado del match: ${error.message}`);
    }
  }

  async createThirdStatus(matchId, files, description) {
    try {
      const match = await matchModel.findByPk(matchId);
      if (!match) throw new Error('No se encontró el match para cambiar el estado.');

      const updateStatus = await matchStatusDatesModel.findOne({
        where: { matchId: matchId, matchStatusId: 2 }
      });

      await updateStatus.update({ enableStatus: false, description });
      await createFiles(files, 2, updateStatus.id);

      const newStatus = await matchStatusDatesModel.create({
        description: null,
        matchStatusId: 3,
        matchId: matchId,
        enableStatus: true
      });

      return newStatus;
    } catch (error) {
      throw new Error(`Error al crear el estado del match: ${error.message}`);
    }
  }
  async createSecondStatus(matchId) {
    try {
      const match = await matchModel.findByPk(matchId);
      if (!match) throw new Error('No se encontró el match para cambiar el estado.');

      await matchStatusDatesModel.update({ enableStatus: false }, { where: { matchId: matchId } });

      const newStatus = await matchStatusDatesModel.create({
        matchStatusId: 2,
        matchId: matchId,
        enableStatus: true
      });
      return newStatus;
    } catch (error) {
      throw new Error(`Error al crear el estado del match: ${error.message}`);
    }
  }
  async deleteMatch(matchId) {
    try {
      const match = await matchModel.findByPk(matchId);
      if (!match) {
        throw new Error(`No se encontró el match con ID ${matchId}`);
      }

      const transactions = await transactionModel.findAll({ where: { matchId } });
      if (transactions.length === 0) {
        throw new Error('No se encontraron transacciones para eliminar.');
      }

      // Eliminar todas las transacciones
      await Promise.all(transactions.map((transaction) => transaction.destroy({ force: true })));

      // Eliminar el match
      await match.destroy({ force: true });

      return { message: 'Match y transacciones eliminados correctamente' };
    } catch (error) {
      throw new Error(`Error al eliminar el match: ${error.message}`);
    }
  }
  async sendUndoRequest(file, reason, description, isClient, matchId) {
    try {
      const newRequest = await UndoRequest.create({
        reason,
        description,
        isClient,
        matchId,
        pendingRevision: true
      });
      return { message: 'Match y transacciones eliminados correctamente' };
    } catch (error) {
      throw new Error(`Error al eliminar el match: ${error.message}`);
    }
  }

  async fullInfoMatch(matchId) {
    try {
      const checkMatch = await matchModel.findByPk(matchId, {
        include: [
          {
            model: matchStatusDatesModel,
            as: 'matchstatusDates',
            include: [{ model: fileModel, as: 'files' }]
          },
          {
            model: requirementModel,
            as: 'requirements',
            include: [{ model: ServiceModel, as: 'services' }]
          },
          {
            model: matchConversationsModel,
            as: 'matchConversations'
          },
          { model: transactionModel, as: 'transactions' },
          {
            model: ArtistModel,
            as: 'artists',
            include: [{ model: ProfileModel, as: 'profiles', required: false }]
          },
          {
            model: ClientModel,
            as: 'clients',
            include: [{ model: ProfileModel, as: 'profiles', required: false }]
          }
        ]
      });

      if (!checkMatch) throw new Error(`No se encontró el match asociado.`);

      // Convertir a JSON para evitar estructuras circulares
      const matchData = checkMatch.toJSON();

      // Obtener el estado activo
      const activeStatus = matchData.matchstatusDates.find((status) => status.enableStatus);

      // Agregar isReadOnly en matchstatusDates
      const matchStatus = matchData.matchstatusDates.map((status) => ({
        ...status,
        isReadOnly: !status.enableStatus && status.matchStatusId < activeStatus.matchStatusId
      }));

      const ProfileImages = {
        client: null,
        artist: null
      };

      // if (typeof checkMatch.clients.profiles.profileImage == 'string') {
      //   ProfileImages.client = checkMatch.clients.profiles.profileImage[0]?.data;
      // } else {
      //   ProfileImages.client = JSON.parse(checkMatch.clients.profiles.profileImage)?.data;
      // }

      // if (typeof checkMatch.clients.artists.profileImage == 'string') {
      //   ProfileImages.artist = checkMatch.artists.profiles.profileImage[0]?.data;
      // } else {
      //   // ProfileImages.artist = JSON.parse(checkMatch.artists.profiles.profileImage)?.data;
      // }

      const checkRequirement = await requirementModel.findByPk(matchData.requirementId);
      if (!checkRequirement) throw new Error(`No se encontró el requerimiento asociado.`);

      const matchInfo = {
        id: matchData.id,
        name: matchData.requirements.name,
        description: matchData.requirements.description,
        budget: matchData.requirements.budget,
        considerations: matchData.requirements.considerations,
        serviceName: matchData.requirements.services.name,
        nameContact: matchData.requirements.nameContact,
        emailContact: matchData.requirements.emailContact,
        phoneContact: matchData.requirements.phoneContact,
        address: matchData.requirements.address,
        regionName: matchData.requirements.regionName,
        communeName: matchData.requirements.communeName,
        closed: matchData.closed
      };

      const artistInfo = {
        id: matchData.artists.profiles.id,
        artistId: matchData.artists.id,
        name: matchData.artists.profiles.name,
        lastName: matchData.artists.profiles.lastName,
        email: matchData.artists.profiles.email,
        phone: matchData.artists.profiles.phone,
        instagramUrl: matchData.artists.instagramUrl,
        facebookUrl: matchData.artists.facebookUrl,
        webUrl: matchData.artists.webUrl,
        restrictions: matchData.artists.restrictions,
        styles: matchData.artists.styles
      };
      const clientInfo = {
        id: matchData.clients.profiles.id,
        artistId: matchData.clients.id,
        name: matchData.clients.profiles.name,
        lastName: matchData.clients.profiles.lastName,
        email: matchData.clients.profiles.email,
        phone: matchData.clients.profiles.phone
      };

      return {
        matchInfo,
        artistInfo,
        clientInfo,
        matchConversations: matchData.matchConversations,
        matchstatusDates: matchData.matchstatusDates,
        matchStatus,
        ProfileImages
      };
    } catch (error) {
      throw new Error(`Error al crear el match: ${error.message}`);
    }
  }

  async matchWithTransaction(matchId) {
    try {
      const checkRequirement = await requirementModel.findOne({
        where: { clientToken: matchId }

        // include: [
        // {
        //   model: ArtistModel,
        //   as: 'artists',
        //   include: [{ model: ProfileModel, as: 'profiles', required: false }]
        // },
        // {
        //   model: ClientModel,
        //   as: 'clients',
        //   include: [{ model: ProfileModel, as: 'profiles', required: false }]
        // }
        // ]
      });
      if (!checkRequirement) throw new Error('No se encontró el match para cambiar el estado.');

      const clientCommision = await commisionModel.findOne({ where: { isActive: true } });
      const clientPercent = parseFloat(clientCommision.percent); // Convertir a número decimal
      const clientCommisionAmount = Math.floor((checkRequirement.budget * clientPercent) / 100);

      const formatResponse = {
        ...checkRequirement,
        commisionAmount: clientCommisionAmount
        // total: checkMatch.transactions[0].clientAmount,
        // commisionAmount: checkMatch.transactions[0].clientCommisionAmount,
        // budget: checkRequirement.budget,
        // artistName: checkMatch.artists.profiles.name,
        // clientId: checkMatch.clients.id,
        // clientName: checkMatch.clients.profiles.name,
        // artistId: checkMatch.artists.id,
        // requirementName: checkRequirement.name,
        // requirementId: checkRequirement.id
      };

      return formatResponse;
    } catch (error) {
      throw new Error(`Error al crear el match: ${error.message}`);
    }
  }
  async createMatchComment(matchId, comment, isClient, lastCommentNumber) {
    try {
      const match = await matchModel.findByPk(matchId);
      if (!match) throw new Error('No se encontró el match para cambiar el estado.');

      const newComment = await matchConversationsModel.create({
        isClient,
        orderComment: lastCommentNumber + 1,
        matchId,
        comment
      });
      return newComment;
    } catch (error) {
      throw new Error(`Error al crear el estado del match: ${error.message}`);
    }
  }
}
module.exports = matchService;

async function transactionCallback(req, res) {
  // url
  try {
    const { artistId, clientId, requirementId } = req.params;

    const { token, estado, medio_pago, fecha, monto, producto, orden_id } = req.body;

    if (estado != 'OK') {
      throw new Error(`Error en el pago.`);
    }

    const checkRequirement = await RequirementModel.findByPk(requirementId);
    if (!checkRequirement) throw new Error(`No se encontró el requerimiento asociado.`);

    await checkRequirement.update({ requirementStatusId: 3 });

    const artist = await ProfileModel.findByPk(artistId, {
      include: [
        {
          model: ArtistModel,
          as: 'artists'
        }
      ]
    });
    if (!artist) throw new Error(`No se encontró el artista asociado.`);

    const client = await ProfileModel.findByPk(clientId, {
      include: [
        {
          model: ClientModel,
          as: 'clients'
        }
      ]
    });
    if (!client) throw new Error(`No se encontró el cliente asociado.`);

    const newMatch = await matchModel.create({
      artistId: artist.artists[0].id,
      clientId: client.clients[0].id,
      requirementId
    });
    if (!newMatch) throw new Error(`Error al crear nuevo match.`);

    const artistCommision = await artistCommisionModel.findOne({ where: { isActive: true } });
    const clientCommision = await commisionModel.findOne({ where: { isActive: true } });

    const clientPercent = parseFloat(clientCommision.percent); // Convertir a número decimal
    const artistPercent = parseFloat(artistCommision.percent); // Convertir a número decimal
    const budget = parseInt(checkRequirement.budget); // Convertir a entero
    const clientCommisionAmount = Math.floor((budget * clientPercent) / 100); // Redondear hacia abajo
    const clientAmount = budget + clientCommisionAmount;

    const artistCommisionAmount = Math.floor((budget * artistPercent) / 100); // Redondear hacia abajo
    const artistAmount = budget - artistCommisionAmount;

    await transactionModel.create({
      matchId: newMatch.id,
      transactionStatusId: 1,
      clientCommisionId: clientCommision.id,
      clientCommisionAmount: clientCommisionAmount,
      clientAmount: clientAmount,
      artistCommisionId: artistCommision.id,
      artistCommisionAmount: artistCommisionAmount,
      artistAmount: artistAmount,
      payType: 1,
      clientPaymentDay: new Date()
    });

    const NoSelectedApplicants = await ApplicantsRequirementModel.findAll({
      where: {
        requirementId,
        artistId: { [Op.ne]: artist.artists[0].id } // Excluir el artista seleccionado
      },
      include: [
        { model: ArtistModel, as: 'artists', include: [{ model: ProfileModel, as: 'profiles' }] }
      ]
    });
    if (!NoSelectedApplicants) throw new Error(`No se encontraron los postulantes.`);

    // Actualizar el estado de los no seleccionados a applicantStatusId = 3
    await ApplicantsRequirementModel.update(
      { applicantStatusId: 3 },
      {
        where: {
          requirementId,
          artistId: { [Op.ne]: artist.artists[0].id }
        }
      }
    );

    // Obtener el aplicante seleccionado
    const SelectedApplicant = await ApplicantsRequirementModel.findOne({
      where: { requirementId, artistId: artist.artists[0].id },
      include: [
        { model: ArtistModel, as: 'artists', include: [{ model: ProfileModel, as: 'profiles' }] }
      ]
    });

    const requirement = await requirementModel.findByPk(requirementId);

    const requirementName = requirement.name;
    const matchId = newMatch.id;
    const clientData = { clientName: client.name, clientEmail: client.email };
    const artistSelected = {
      ArtistName: SelectedApplicant.artists.profiles.name,
      ArtistEmail: SelectedApplicant.artists.profiles.email
    };
    const noSelectedArtists = NoSelectedApplicants.map((applicant) => ({
      ArtistName: applicant.artists?.profiles?.name || 'Sin nombre',
      ArtistEmail: applicant.artists?.profiles?.email || 'Sin correo'
    }));

    await sendMatchResultsMail(
      artistSelected,
      noSelectedArtists,
      clientData,
      requirementName,
      matchId
    );

    await services.createFirstStatus(matchId);

    // Si hay un seleccionado, actualizar su estado a applicantStatusId = 2
    if (SelectedApplicant) {
      await SelectedApplicant.update({ applicantStatusId: 2 });
    }
    res.sendStatus(200);
  } catch (error) {
    throw new Error(`Error al crear el estado del match: ${error.message}`);
  }
}
const axios = require('axios');

const PAGAENLINEA_URL = process.env.PAGAENLINEA_URL; // Reemplaza con la URL real de Pagaenlinea
const COD_MERCHANT = process.env.COD_MERCHANT;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const APP_URL = process.env.APP_URL;

async function transactionCreatePayment(req, res, next) {
  try {
    const { monto, email, requirementId, artistId, clientId } = req.body;

    const requirementToUpdate = await RequirementModel.findByPk(requirementId);
    if (!requirementToUpdate) {
      return res.status(400).json({ error: 'No se encontro el requerimiento', requirementId });
    }

    const orden_id = uuidv4();

    const payload = {
      orden_id,
      monto: monto,
      email: email || '', // Opcional
      producto: 'Servicio Creatimatch',
      url_retorno: `${APP_URL}/payment-confirm/${requirementId}/${artistId}/${clientId}`, // Redirección después del pago
      url_webhook: `${APP_URL}/api/v1/match/payment-confirm/${artistId}/${clientId}/${requirementId}` // Redirección después del pago
    };

    // Enviar solicitud a Pagaenlinea
    const response = await axios.post(PAGAENLINEA_URL, payload, {
      headers: {
        codmerchant: COD_MERCHANT,
        'private-key': PRIVATE_KEY,
        'Content-Type': 'application/json'
      }
    });

    // response.data.token;
    // token bd2a0137801bae4b1e7724764f5f9cbb#15541 antes de guardarlo quiero quitarle #15541, todo lo despues del#

    // Verificar si la creación del pago fue exitosa
    if (response.data.cod_retorno === '00') {
      const cleanedToken = response.data.token.split('#')[0];

      await requirementToUpdate.update({ clientToken: cleanedToken });

      return http.sendOk(res, `Match creado con exito`, {
        url: response.data.url,
        token: response.data.token,
        url_webhook: payload.url_webhook
      });
    } else {
      return http.badRequest(res, `Error al generar el pago`, response.data);
    }
  } catch (error) {
    next(error);
  }
}

module.exports = {
  undoRequest,
  transactionCreatePayment,
  transactionCallback,
  updateFifthMatchStatus,
  allMatch,
  allMatchClient,
  getOneMatch,
  createNewMatchStatus,
  deleteMatchAndTransaction,
  cancelMatch,
  payMatch,
  allMatchArtist,
  allTransactionMatch,
  payArtistMatch,
  payReturnMatch,
  getMatchWithTransaction,
  createMatch,
  createFirstMatchStatus,
  getFullMatch,
  createSecondMatchStatus,
  createThirdMatchStatus,
  createFourthMatchStatus,
  createFifthMatchStatus,
  sendMatchComment
};
