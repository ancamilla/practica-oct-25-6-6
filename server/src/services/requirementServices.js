const { Sequelize, Op } = require('sequelize');
const { http, validateParams, helpers } = require('../utils/index.js');
const RequirementModel = require('../models/requirement/requirementModel.js');
const requirementStatusModel = require('../models/requirement/requirementStatusModel.js');
const ServiceModel = require('../models/requirement/serviceModel');
const RequirementCharModel = require('../models/requirement/requirementCharacteristicModel.js');
const CharacteristicModel = require('../models/requirement/characteristicModel.js');
const OptionModel = require('../models/requirement/optionModel.js');
const FileModel = require('../models/resource/fileModel.js');
const MandatoryCharacteristicsModel = require('../models/requirement/mandatoryCharacteristicModel.js');
const ClientModel = require('../models/users/clientModel.js');
const ProfileModel = require('../models/profile/profileModel.js');
const questionModel = require('../models/question/questionModel.js');
const answerModel = require('../models/question/answerModel.js');
const applicantModel = require('../models/requirement/applicantRequirementModel.js');
const ArtistModel = require('../models/users/artistModel.js');
const reportModel = require('../models/requirement/reportModel.js');
const matchModel = require('../models/match/matchModel.js');
const matchStatusDateModel = require('../models/match/matchStatusDate.js');
const { createFiles, ReadFiles } = require('../utils/handleFiles');
const commisionModel = require('../models/match/commisionModel.js');
const matchStatusModel = require('../models/match/matchStatusModel.js');
const applicantRequirements = require('../models/requirement/applicantRequirementModel');

const RequirementCharacteristicResponseModel = require('../models/requirement/requirementCharacteristicResponseModel.js');
const TransactionModel = require('../models/match/transactionModel.js');
const { sendNewCommentEmail, sendArtistWasPaidEmail } = require('../utils/helpers.js');

class RequirementServices {
  async getAll() {
    try {
      const requirements = await RequirementModel.findAll({
        include: [
          { model: applicantRequirements, as: 'applicantRequirements' },
          {
            model: ServiceModel,
            as: 'services'
          },
          {
            model: RequirementCharModel,
            as: 'requirementCharacteristics',
            include: [
              {
                model: CharacteristicModel,
                as: 'characteristics',
                include: [
                  {
                    model: OptionModel,
                    as: 'options'
                  }
                ]
              }
            ]
          },
          {
            model: requirementStatusModel,
            as: 'requirementStatus',
            required: false
          }
        ],
        order: [
          [
            Sequelize.literal(`CASE "requirement_status_id"
                        WHEN 2 THEN 1
                        WHEN 1 THEN 2
                        WHEN 4 THEN 3
                        WHEN 5 THEN 4
                        ELSE 5 END`),
            'ASC'
          ],
          ['createdAt', 'DESC']
        ]
      });

      const formattedResource = requirements.map((req) => ({
        id: req.id,
        name: req.name,
        serviceName: req.services.name,
        createdAt: req.createdAt,
        isVisible: req.isVisible,
        budget: req.budget,
        region: req.regionName,
        commune: req.communeName,
        estimatedTime: req.estimatedTime,
        applicantCount: req.applicantRequirements.length,
        status:
          req.requirementStatus.name === 'Con postulantes'
            ? `Con ${req.applicantRequirements.length} ${
                req.applicantRequirements.length > 1 ? 'postulantes' : 'postulante'
              }`
            : req.requirementStatus.name
      }));

      return formattedResource;
    } catch (error) {
      throw new Error(`Error al obtener los requerimientos: ${error.message}`);
    }
  }
  async getAllVisible() {
    try {
      const requirements = await RequirementModel.findAll({
        where: { isVisible: true },
        include: [
          {
            model: ServiceModel,
            as: 'services'
          },
          {
            model: RequirementCharModel,
            as: 'requirementCharacteristics',
            include: [
              {
                model: CharacteristicModel,
                as: 'characteristics',
                include: [
                  {
                    model: OptionModel,
                    as: 'options'
                  }
                ]
              }
            ]
          },
          {
            model: FileModel,
            as: 'files',
            required: false
          },
          {
            model: requirementStatusModel,
            as: 'requirementStatus',
            required: false
          },
          {
            model: ClientModel,
            as: 'clients',
            required: false,
            include: [
              {
                model: ProfileModel,
                as: 'profiles',
                required: false
              }
            ]
          }
        ],
        order: [
          [
            Sequelize.literal(`CASE "requirement_status_id"
                        WHEN 2 THEN 1
                        WHEN 1 THEN 2
                        WHEN 4 THEN 3
                        WHEN 5 THEN 4
                        ELSE 5 END`),
            'ASC'
          ],
          ['createdAt', 'DESC']
        ]
      });

      return requirements;
    } catch (error) {
      throw new Error(`Error al obtener los requerimientos: ${error.message}`);
    }
  }

  async getAllFiltered(filters) {
    try {
      const requirements = await RequirementModel.findAll({
        include: [
          {
            model: ServiceModel,
            as: 'services'
          },
          {
            model: RequirementCharModel,
            as: 'requirementCharacteristics',
            include: [
              {
                model: CharacteristicModel,
                as: 'characteristics',
                include: [
                  {
                    model: OptionModel,
                    as: 'options'
                  }
                ]
              }
            ]
          },
          {
            model: FileModel,
            as: 'files',
            required: false
          },
          {
            model: requirementStatusModel,
            as: 'requirementStatus',
            required: false
          },
          {
            model: ClientModel,
            as: 'clients',
            required: false,
            include: [
              {
                model: ProfileModel,
                as: 'profiles',
                required: false
              }
            ]
          }
        ],
        order: [
          [
            Sequelize.literal(`CASE "requirement_status_id"
                        WHEN 2 THEN 1
                        WHEN 1 THEN 2
                        WHEN 4 THEN 3
                        WHEN 5 THEN 4
                        ELSE 5 END`),
            'ASC'
          ],
          ['createdAt', 'DESC']
        ]
      });

      return requirements;
    } catch (error) {
      throw new Error(`Error al obtener los requerimientos: ${error.message}`);
    }
  }
  async getMinAndMaxFiltersValue() {
    try {
      const requirements = await RequirementModel.findAll({
        attributes: ['estimatedTime', 'budget']
      });

      const estimatedTimes = requirements
        .map((req) => Number(req.estimatedTime)) // Convertimos a número
        .filter((num) => !isNaN(num)); // Filtramos valores inválidos

      const budgets = requirements.map((req) => Number(req.budget)).filter((num) => !isNaN(num));

      return {
        minBudget: Math.min(...budgets),
        maxBudget: Math.max(...budgets),
        minEstimatedTime: Math.min(...estimatedTimes),
        maxEstimatedTime: Math.max(...estimatedTimes)
      };
    } catch (error) {
      throw new Error(`Error al obtener los valores de filtros: ${error.message}`);
    }
  }

  async uploadArtistVoucher(files, matchId) {
    try {
      const transaction = await TransactionModel.findOne({
        where: { matchId },
        include: [
          {
            model: matchModel,
            as: 'matchs',
            include: [
              {
                model: ArtistModel,
                as: 'artists',
                include: [{ model: ProfileModel, as: 'profiles' }]
              },
              {
                model: RequirementModel,
                as: 'requirements'
              }
            ]
          }
        ]
      });

      await transaction.update({
        ArtistWasPaid: true,
        artistPaymentDay: new Date(),
        AdminPendingToPaid: false
      });

      const matchToUpdate = await matchModel.findByPk(matchId);

      await matchToUpdate.update({ artistPaid: true });

      await createFiles(files, 5, transaction.id);

      await sendArtistWasPaidEmail(
        transaction.matchs.artists.profiles.name,
        transaction.matchs.artists.profiles.email,
        transaction.matchs.requirements.name
      );
    } catch (error) {
      throw new Error(`Error al obtener los valores de filtros: ${error.message}`);
    }
  }

  async getPublic() {
    try {
      const requirements = await RequirementModel.findAll({
        where: {
          requirementStatusId: 2
        },
        include: [
          {
            model: RequirementCharModel,
            as: 'requirementCharacteristics',
            include: [
              {
                model: CharacteristicModel,
                as: 'characteristics',
                include: [
                  {
                    model: OptionModel,
                    as: 'options'
                  }
                ]
              }
            ]
          },
          {
            model: FileModel,
            as: 'files',
            required: false
          },
          {
            model: ClientModel,
            as: 'clients',
            required: false,
            include: [
              {
                model: ProfileModel,
                as: 'profiles',
                required: false
              }
            ]
          }
        ],
        order: [
          [
            Sequelize.literal(`CASE "requirement_status_id"
                        WHEN 2 THEN 1
                        WHEN 1 THEN 2
                        WHEN 4 THEN 3
                        WHEN 5 THEN 4
                        ELSE 5 END`),
            'ASC'
          ],
          ['createdAt', 'DESC']
        ]
      });
      return requirements;
    } catch (error) {
      throw new Error(`Error al obtener los requerimientos: ${error.message}`);
    }
  }
  async getOne(requirementId) {
    try {
      const requirement = await RequirementModel.findByPk(requirementId, {
        include: [
          {
            model: ServiceModel,
            as: 'services'
          },
          {
            model: RequirementCharModel,
            as: 'requirementCharacteristics',
            include: [
              {
                model: CharacteristicModel,
                as: 'characteristics',
                include: [
                  {
                    model: OptionModel,
                    as: 'options'
                  }
                ]
              },
              {
                model: RequirementCharacteristicResponseModel,
                as: 'requirementCharacteristicResponses'
              }
            ]
          },
          {
            model: FileModel,
            as: 'files',
            required: false
          },
          {
            model: ClientModel,
            as: 'clients',
            required: false,
            include: [
              {
                model: ProfileModel,
                as: 'profiles',
                required: false
              }
            ]
          },
          {
            model: questionModel,
            as: 'questions',
            required: false,
            include: [
              {
                model: answerModel,
                as: 'answers',
                required: false
              }
            ],
            order: [['created_at', 'DESC']]
          },
          {
            model: applicantModel,
            as: 'applicantRequirements',
            required: false,
            where: { requirementId },
            include: [
              {
                model: ArtistModel,
                as: 'artists',
                required: false,
                include: [
                  {
                    model: ProfileModel,
                    as: 'profiles',
                    required: false
                  }
                ]
              }
            ]
          }
        ]
      });

      if (!requirement) throw new Error('No se encontró el requerimiento buscado.');

      const processedFiles = await ReadFiles(requirement.files);

      requirement.questions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      requirement.questions.forEach((question) => {
        question.answers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      });

      // Procesar características y sus respuestas
      const processedCharacteristics = requirement.requirementCharacteristics.map(
        (characteristic) => ({
          characteristic: characteristic.characteristics,
          response: characteristic.requirementCharacteristicResponses.map(
            (response) => response.dataValues.r
          )[0]
        })
      );

      const formattedResource = {
        id: requirement.id,
        name: requirement.name,
        description: requirement.description,
        requirementStatusId: requirement.requirementStatusId,
        service: requirement.services.name,
        serviceId: requirement.services.id,
        regionName: requirement.regionName,
        communeName: requirement.communeName,
        address: requirement.address,
        budget: requirement.budget,
        executionTime: requirement.executionTime,
        considerations: requirement.considerations,
        nameContact: requirement.nameContact,
        emailContact: requirement.emailContact,
        phoneContact: requirement.phoneContact,
        requirementCharacteristics: processedCharacteristics,
        estimatedTime: requirement.estimatedTime,
        awardDate: requirement.awardDate,
        clients: requirement.clients,
        questions: requirement.questions,
        files: processedFiles || [],
        applicant: requirement.applicantRequirements || []
      };

      return formattedResource;
    } catch (error) {
      throw new Error(`Error al obtener la comisión activa: ${error.message}`);
    }
  }

  async changeStatus(requirementId) {
    try {
      const requirement = await RequirementModel.findByPk(requirementId);
      if (!requirement) throw new Error('No se encontró el requerimiento a editar.');

      requirement.isVisible = !requirement.isVisible;
      await requirement.save();

      return requirement;
    } catch (error) {
      throw new Error(`Error al cambiar el estado del requerimiento: ${error.message}`);
    }
  }

  async getClient(clientId) {
    try {
      const checkClient = await ClientModel.findByPk(clientId);
      if (!checkClient) throw new Error('No se encontró el cliente buscado.');

      const clientRequirement = await ClientModel.findByPk(clientId, {
        include: [
          {
            model: RequirementModel,
            as: 'requirements',
            required: false,
            include: [
              { model: applicantRequirements, as: 'applicantRequirements' },
              {
                model: RequirementCharModel,
                as: 'requirementCharacteristics',
                required: false,
                include: [
                  {
                    model: CharacteristicModel,
                    as: 'characteristics',
                    required: false,
                    include: [
                      {
                        model: OptionModel,
                        as: 'options',
                        required: false
                      }
                    ]
                  }
                ]
              },
              {
                model: requirementStatusModel,
                as: 'requirementStatus',
                required: false
              },
              {
                model: ServiceModel,
                as: 'services',
                required: false
              },
              {
                model: FileModel,
                as: 'files',
                required: false
              }
            ]
          },
          {
            model: ProfileModel,
            as: 'profiles',
            required: false
          }
        ]
      });

      const formatRequirement = clientRequirement.requirements.map((req) => ({
        id: req.id,
        name: req.name,
        service: req.services.name,
        isVisible: req.isVisible ? 'Publicado' : 'Oculto',
        awardDate: req.awardDate,
        status:
          req.requirementStatus.name === 'Con postulantes'
            ? `Con ${req.applicantRequirements.length} ${
                req.applicantRequirements.length > 1 ? 'postulantes' : 'postulante'
              }`
            : req.requirementStatus.name
      }));

      // Contar los estados específicos
      let requirementCount = { created: 0, asignament: 0, close: 0 };

      clientRequirement.requirements.map((requirement) => {
        if (requirement.requirementStatusId === 1) requirementCount.created++;
        if (requirement.requirementStatusId === 4) requirementCount.asignament++;
        if (requirement.requirementStatusId === 5) requirementCount.close++;
      });
      return { formatRequirement, requirementCount: requirementCount };
    } catch (error) {
      throw new Error(`Error al obtener los requerimientos: ${error.message}`);
    }
  }

  async create(data) {
    try {
      const { files, characteristicsResponses, considerations, ...rest } = data; // characteristicsResponses es el arreglo con { characteristicsId, response }
      const validation = validateParams.validateFormData(rest);
      if (!validation.valid) throw new Error(`${validation.error}`);

      // Crear el nuevo requerimiento
      const newRequirement = await RequirementModel.create(rest);

      // Verificar las características obligatorias asociadas al servicio
      const checkCharacteristic = await MandatoryCharacteristicsModel.findAll({
        where: { serviceId: newRequirement.serviceId }
      });

      // Crear las RequirementCharacteristic
      let requirementCharacteristics = [];

      if (checkCharacteristic.length > 0) {
        const characteristics = checkCharacteristic.map((item) => item.characteristicId);
        const characteristicRecords = characteristics.map((id) => ({
          requirementId: newRequirement.id,
          characteristicId: id
        }));
        requirementCharacteristics = await RequirementCharModel.bulkCreate(characteristicRecords, {
          returning: true
        });
      }

      // Mapear characteristicsId a requirementCharacteristicId
      const requirementCharMap = requirementCharacteristics.reduce((acc, item) => {
        acc[item.characteristicId] = item.id;
        return acc;
      }, {});

      // Crear las RequirementCharacteristicResponse
      if (characteristicsResponses && characteristicsResponses.length > 0) {
        const responseRecords = characteristicsResponses.map(({ characteristicsId, response }) => ({
          requirementCharacteristicId: requirementCharMap[characteristicsId],
          response
        }));
        await RequirementCharacteristicResponseModel.bulkCreate(responseRecords);
      }

      // Crear archivos si existen
      await createFiles(files, 1, newRequirement.id);

      return newRequirement;
    } catch (error) {
      throw new Error(`Error al crear el requerimiento: ${error.message}`);
    }
  }

  async update(requirementId, data) {
    try {
      const { files, characteristicsResponses, ...rest } = data;

      const requirement = await RequirementModel.findByPk(requirementId);
      if (!requirement) throw new Error('No se encontró el requerimiento a modificar.');

      const chars = await RequirementCharModel.findAll({
        where: { requirementId },
        attributes: ['id'], // Solo obtener los IDs
        raw: true
      });

      const charsId = chars.map((char) => char.id);

      if (charsId.length > 0) {
        await RequirementCharacteristicResponseModel.destroy({
          where: {
            requirementCharacteristicId: charsId
          },
          force: true
        });
      }

      await RequirementCharModel.destroy({
        where: { requirementId },
        force: true
      });

      const checkCharacteristic = await MandatoryCharacteristicsModel.findAll({
        where: { serviceId: rest.serviceId }
      });

      let requirementCharacteristics = [];
      if (checkCharacteristic.length > 0) {
        const characteristics = checkCharacteristic.map((item) => item.characteristicId);
        const characteristicRecords = characteristics.map((id) => ({
          requirementId,
          characteristicId: id
        }));

        requirementCharacteristics = await RequirementCharModel.bulkCreate(characteristicRecords);
      }

      const requirementCharMap = requirementCharacteristics.reduce((acc, item) => {
        acc[item.characteristicId] = item.id;
        return acc;
      }, {});

      const responseRecords = characteristicsResponses.map(({ characteristicsId, response }) => ({
        requirementCharacteristicId: requirementCharMap[characteristicsId],
        response
      }));
      await RequirementCharacteristicResponseModel.bulkCreate(responseRecords);

      await createFiles(files, 1, requirementId);

      await requirement.update(rest);

      return requirement;
    } catch (error) {
      throw new Error(`Error al actualizar el requerimiento: ${error.message}`);
    }
  }

  // Question and Answer
  async createQuest(data) {
    try {
      let newQuestion;
      const validation = validateParams.validateFormData(data);
      if (!validation.valid) throw new Error(`${validation.error}`);
      if (data.private) {
        const checkQuestion = await questionModel.findAll({
          where: { requirementId: data.requirementId, private: true }
        });
        const order = checkQuestion.length + 1;
        newQuestion = await questionModel.create({
          requirementId: data.requirementId,
          content: data.content,
          profileId: data.profileId,
          private: data.private,
          order
        });
      } else {
        const checkQuestion = await questionModel.findAll({
          where: { requirementId: data.requirementId, private: false }
        });
        const order = checkQuestion.length + 1;
        newQuestion = await questionModel.create({
          requirementId: data.requirementId,
          content: data.content,
          profileId: data.profileId,
          private: data.private,
          order
        });
      }

      const requirement = await RequirementModel.findByPk(data.requirementId, {
        attributes: ['id', 'name', 'nameContact', 'emailContact']
      });
      if (!requirement) throw new Error('Requerimiento no encontrado.');

      await sendNewCommentEmail(
        requirement.nameContact,
        requirement.emailContact,
        requirement.name,
        requirement.id
      );

      return newQuestion;
    } catch (error) {
      throw new Error(`Error al crear el requerimiento: ${error.message}`);
    }
  }

  async createAns(data) {
    try {
      const validation = validateParams.validateFormData(data);
      if (!validation.valid) throw new Error(`${validation.error}`);
      const newAnswer = await answerModel.create(data);
      return newAnswer;
    } catch (error) {
      throw new Error(`Error al crear el requerimiento: ${error.message}`);
    }
  }
  async updateAns(data, answerId) {
    try {
      // Verificar si la respuesta existe
      const answerToUpdate = await answerModel.findOne({ where: { id: answerId } });

      if (!answerToUpdate) {
        throw new Error('Respuesta no encontrada');
      }

      // Validar el contenido
      if (!data.content || data.content.trim() === '') {
        throw new Error('El contenido no puede estar vacío');
      }

      // Actualizar la respuesta
      const answerUpdated = await answerToUpdate.update({ content: data.content });

      return answerUpdated;
    } catch (error) {
      // Retornar el error con un mensaje más claro
      throw new Error(`Error al actualizar respuesta: ${error.message}`);
    }
  }

  async delete(requirementId) {
    try {
      const requirement = await RequirementModel.findByPk(requirementId);
      if (!requirement) throw new Error('No se encontró el requerimiento que desea eliminar.');
      if (requirement.requirementStatusId === 3)
        throw new Error('El requerimiento no puede ser eliminado, porque esta en estado match.');

      const checkQuestion = await questionModel.findOne({ where: { requirementId } });
      if (checkQuestion) await answerModel.destroy({ where: { questionId: checkQuestion.id } });
      await questionModel.destroy({ where: { requirementId } });
      await applicantModel.destroy({ where: { requirementId } });
      await RequirementCharModel.destroy({ where: { requirementId } });
      await FileModel.destroy({ where: { requirementId } });
      await RequirementModel.destroy({ where: { id: requirementId } });
      return requirement;
    } catch (error) {
      throw new Error(`Error al actualizar el requerimiento: ${error.message}`);
    }
  }

  // REPORTS
  async createReport(data) {
    try {
      const { files, ...rest } = data;
      const validation = validateParams.validateFormData(rest);
      if (!validation.valid) throw new Error(`${validation.error}`);
      const checkMatch = await matchModel.findByPk(rest.matchId);
      if (!checkMatch) throw new Error('No se encontró el match para crear el reporte.');
      const newAnswer = await reportModel.create({
        initialService: checkMatch.createdAt,
        stateId: 1,
        matchId: rest.matchId,
        reason: rest.reason,
        isReturnMatch: rest.isReturnMatch
      });
      await createFiles(files, 4, newAnswer.id);

      return newAnswer;
    } catch (error) {
      throw new Error(`Error al crear el reporte: ${error.message}`);
    }
  }

  async allReports() {
    try {
      const reports = await reportModel.findAll({
        include: [
          {
            model: matchModel,
            as: 'match',
            required: false,
            include: [
              {
                model: RequirementModel,
                as: 'requirements'
              },
              {
                model: ClientModel,
                as: 'clients',
                required: false,
                include: [
                  {
                    model: ProfileModel,
                    as: 'profiles',
                    required: false
                  }
                ]
              }
            ]
          }
        ]
      });

      return reports;
    } catch (error) {
      throw new Error(`Error al obtener los reportes: ${error.message}`);
    }
  }

  async oneReport(reportId) {
    try {
      const reports = await reportModel.findByPk(reportId, {
        include: [
          {
            model: FileModel,
            as: 'files',
            required: false
          },
          {
            model: matchModel,
            as: 'match',
            required: false,
            include: [
              {
                model: RequirementModel,
                as: 'requirements'
              },
              {
                model: ClientModel,
                as: 'clients',
                required: false,
                include: [
                  {
                    model: ProfileModel,
                    as: 'profiles',
                    required: false
                  }
                ]
              }
            ]
          }
        ]
      });

      if (!reports) throw new Error('No se encontró el reporte.');

      const processedFiles = await ReadFiles(reports.files);

      const formattedReports = {
        id: reports.id,
        reason: reports.reason,
        initialService: reports.initialService,
        isReturnMatch: reports.isReturnMatch,
        match: reports.match,
        files: processedFiles || []
      };
      return formattedReports;
    } catch (error) {
      throw new Error(`Error al obtener los reportes: ${error.message}`);
    }
  }

  async aprovedOrRejected(reportId, body) {
    try {
      const { stateId, reason } = body;
      const reports = await reportModel.findByPk(reportId);
      let updateReport;
      if (!reports) throw new Error('No se encontró el reporte.');

      if (stateId === 2) {
        // TODO: si es true este se realizara  la cancelacion del match con devolución
        const checkMatch = await matchModel.findByPk(reports.matchId);
        if (!checkMatch) throw new Error('No se encontró el match.');
        await matchStatusDateModel.destroy({ where: { matchId: reports.matchId } });
        await matchModel.destroy({ where: { id: reports.matchId } });
        if (reports.isReturnMatch)
          await RequirementModel.update(
            { stateId: 2 },
            { where: { id: checkMatch.requirementId } }
          );
        updateReport = await reports.update({ stateId, where: { id: reportId } });
      } else if (stateId === 3) {
        updateReport = await reports.update({ stateId, where: { id: reportId } });
      }
      // reason es para adjuntarla al correo
      // TODO: enviar email a cliente con la resolucion tomada
      return updateReport;
    } catch (error) {
      throw new Error(`Error al obtener los reportes: ${error.message}`);
    }
  }
  // REPORTS
  async getReceivePaids() {
    try {
      const transactionsDone = await matchModel.findAll({
        where: { clientPaid: true },
        include: [
          {
            model: matchStatusDateModel,
            as: 'matchstatusDates',
            where: { enableStatus: true },
            include: [
              {
                model: matchStatusModel,
                as: 'MatchStatus'
              }
            ]
          },
          { model: TransactionModel, as: 'transactions' },
          {
            model: RequirementModel,
            as: 'requirements',
            include: [
              {
                model: ServiceModel,
                as: 'services'
              }
            ]
          }
        ]
      });

      const formatResponse = transactionsDone.map((item) => ({
        id: item.id,
        name: item.requirements.name,
        matchId: item.id,
        requirementId: item.requirements.id,
        PaymentDay: item.transactions[0].clientPaymentDay,
        totalIncome: item.transactions[0].clientAmount,
        matchStatus: item.matchstatusDates[0].MatchStatus.name,
        ServiceName: item.requirements.services.name
      }));

      return formatResponse;
    } catch (error) {
      throw new Error(`Error al crear el reporte: ${error.message}`);
    }
  }
  async getArtistOwnPayments(artistId) {
    try {
      const transactionsDone = await matchModel.findAll({
        where: { artistId },
        include: [
          {
            model: matchStatusDateModel,
            as: 'matchstatusDates',
            where: { enableStatus: true },
            include: [
              {
                model: matchStatusModel,
                as: 'MatchStatus'
              }
            ]
          },
          { model: TransactionModel, as: 'transactions', where: { ArtistWasPaid: true } },
          {
            model: RequirementModel,
            as: 'requirements',
            include: [
              {
                model: ServiceModel,
                as: 'services'
              }
            ]
          }
        ]
      });

      const formatResponse = transactionsDone.map((item) => ({
        id: item.requirements.id,
        name: item.requirements.name,
        matchId: item.id,
        requirementId: item.requirements.id,
        PaymentDay: item.transactions[0].artistPaymentDay,
        totalPayed: item.transactions[0].artistAmount,
        matchStatus: item.matchstatusDates[0].MatchStatus.name,
        ServiceName: item.requirements.services.name
      }));

      return formatResponse;
    } catch (error) {
      throw new Error(`Error al obtener los pagos: ${error.message}`);
    }
  }
  async getClientOwnPayments(clientId) {
    try {
      const transactionsDone = await matchModel.findAll({
        where: { clientId },
        include: [
          {
            model: matchStatusDateModel,
            as: 'matchstatusDates',
            where: { enableStatus: true },
            include: [
              {
                model: matchStatusModel,
                as: 'MatchStatus'
              }
            ]
          },
          { model: TransactionModel, as: 'transactions' },
          {
            model: RequirementModel,
            as: 'requirements',
            include: [
              {
                model: ServiceModel,
                as: 'services'
              }
            ]
          }
        ]
      });

      const formatResponse = transactionsDone.map((item) => ({
        id: item.requirements.id,
        name: item.requirements.name,
        matchId: item.id,
        requirementId: item.requirements.id,
        PaymentDay: item.transactions[0].clientPaymentDay,
        totalPayed: item.transactions[0].clientAmount,
        matchStatus: item.matchstatusDates[0].MatchStatus.name,
        ServiceName: item.requirements.services.name
      }));

      return formatResponse;
    } catch (error) {
      throw new Error(`Error al crear al obtener los pagos: ${error.message}`);
    }
  }
  async getPendingsPaids() {
    try {
      const transactionsDone = await matchModel.findAll({
        include: [
          {
            model: ArtistModel,
            as: 'artists',
            include: [{ model: ProfileModel, as: 'profiles' }]
          },
          {
            model: matchStatusDateModel,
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
            model: TransactionModel,
            as: 'transactions',
            include: [{ model: FileModel, as: 'files' }],
            where: { ArtistWasPaid: false, AdminPendingToPaid: true }
          },
          {
            model: RequirementModel,
            as: 'requirements',
            include: [
              {
                model: ServiceModel,
                as: 'services'
              }
            ]
          }
        ]
      });

      const formatResponse = transactionsDone.map((item) => ({
        id: item.id,
        name: item.requirements.name,
        receiptDate: new Date(),
        ReleaseDate: new Date(),
        matchStatus: item.matchstatusDates[0].MatchStatus.name,
        ServiceName: item.requirements.services.name,
        matchId: item.id,
        requirementId: item.requirements.id,
        PaymentDay: item.transactions[0].clientPaymentDay,
        totalIncome: '$' + item.transactions[0].artistAmount.toLocaleString('es'),
        artistName: item.artists.profiles.name + ' ' + item.artists.profiles.lastName,
        artistEmail: item.artists.profiles.email,
        artistId: item.artists.id,
        bank: item.artists.profiles.bank,
        typeAccount: item.artists.profiles.typeAccount,
        isCompany: item.artists.profiles.companyActive,
        bankRut: item.artists.profiles.bankRut
          ? item.artists.profiles.bankRut
          : item.artists.profiles.rut,
        accountHolder: item.artists.profiles.accountHolder
          ? item.artists.profiles.accountHolder
          : item.artists.profiles.name + ' ' + item.artists.profiles.lastName,
        accountNumber: item.artists.profiles.accountNumber,
        voucher: item.transactions[0].files
      }));

      return formatResponse;
    } catch (error) {
      throw new Error(`Error al obtener pagos pendientes: ${error.message}`);
    }
  }
  async getDonePaids() {
    try {
      const transactionsDone = await matchModel.findAll({
        include: [
          {
            model: ArtistModel,
            as: 'artists',
            include: [{ model: ProfileModel, as: 'profiles' }]
          },
          {
            model: matchStatusDateModel,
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
            model: TransactionModel,
            as: 'transactions',
            include: [{ model: FileModel, as: 'files' }],
            where: { ArtistWasPaid: true, AdminPendingToPaid: false }
          },
          {
            model: RequirementModel,
            as: 'requirements',
            include: [
              {
                model: ServiceModel,
                as: 'services'
              }
            ]
          }
        ]
      });

      const formatResponse = transactionsDone.map((item) => ({
        id: item.id,
        name: item.requirements.name,
        receiptDate: new Date(),
        ReleaseDate: new Date(),
        matchStatus: item.matchstatusDates[0].MatchStatus.name,
        ServiceName: item.requirements.services.name,
        matchId: item.id,
        requirementId: item.requirements.id,
        PaymentDay: item.transactions[0].clientPaymentDay,
        totalIncome: '$' + item.transactions[0].artistAmount.toLocaleString('es'),
        artistId: item.artists.id,
        voucher: item.transactions,
        artistName: item.artists.profiles.name + ' ' + item.artists.profiles.lastName,
        artistEmail: item.artists.profiles.email,
        bank: item.artists.profiles.bank,
        typeAccount: item.artists.profiles.typeAccount,
        isCompany: item.artists.profiles.companyActive,
        bankRut: item.artists.profiles.bankRut
          ? item.artists.profiles.bankRut
          : item.artists.profiles.rut,
        accountHolder: item.artists.profiles.accountHolder
          ? item.artists.profiles.accountHolder
          : item.artists.profiles.name + ' ' + item.artists.profiles.lastName,
        accountNumber: item.artists.profiles.accountNumber
      }));

      return formatResponse;
    } catch (error) {
      throw new Error(`Error al obtener pagos pendientes: ${error.message}`);
    }
  }

  async isAwarded(requirementId) {
    try {
      const requirement = await RequirementModel.findByPk(requirementId);

      if (requirement.requirementStatusId == 3) {
        return true;
      }

      return false;
    } catch (error) {
      throw new Error(`Error al crear el reporte: ${error.message}`);
    }
  }

  async getAdminStatistics() {
    try {
      const matches = await matchModel.findAll({
        include: [
          { model: TransactionModel, as: 'transactions' },
          { model: RequirementModel, as: 'requirements' }
        ]
      });

      let totalClientIncome = 0;
      let totalClientCommisions = 0;
      let totalArtistRequerimentPayed = 0;
      let totalBudgets = 0;
      let totalArtistCommisionPayed = 0;
      let totalArtistPayed = 0;

      matches.forEach((match) => {
        totalBudgets += match.requirements.budget || 0;
      });

      matches.forEach((match) => {
        match.transactions.forEach((transaction) => {
          totalClientIncome += transaction.clientAmount || 0;
          totalClientCommisions += transaction.clientCommisionAmount || 0;
          totalArtistRequerimentPayed += transaction.ArtistWasPaid ? transaction.clientAmount : 0;
          totalArtistCommisionPayed += transaction.ArtistWasPaid
            ? transaction.artistCommisionAmount
            : 0;
          totalArtistPayed += transaction.ArtistWasPaid ? transaction.artistAmount : 0;
        });
      });

      const formatResponse = {
        matchQty: matches.length,
        totalBenefit: totalClientCommisions + totalArtistCommisionPayed,
        totalClientIncome,
        totalClientCommisions,
        totalArtistRequerimentPayed,
        totalBudgets,
        totalArtistCommisionPayed,
        totalArtistPayed
      };

      return formatResponse;
    } catch (error) {
      throw new Error(`Error al crear el reporte: ${error.message}`);
    }
  }

  async getResume(requirementId, artistId, clientId) {
    try {
      const requirement = await RequirementModel.findByPk(requirementId);
      if (!requirement) throw new Error('No se encontró requerimiento asociado.');

      const artist = await ArtistModel.findOne({
        where: { profileId: artistId },
        include: [{ model: ProfileModel, as: 'profiles', attributes: ['name', 'id'] }]
      });
      if (!artist) throw new Error('No se encontró requerimiento asociado.');

      const client = await ClientModel.findOne({
        where: { profileId: clientId },
        include: [{ model: ProfileModel, as: 'profiles', attributes: ['name', 'id'] }]
      });
      if (!artist) throw new Error('No se encontró requerimiento asociado.');

      const clientCommision = await commisionModel.findOne({ where: { isActive: true } });
      const clientPercent = parseFloat(clientCommision.percent); // Convertir a número decimal
      const clientCommisionAmount = Math.floor((requirement.budget * clientPercent) / 100);

      const formatResponse = {
        requirementName: requirement.name,
        artistName: artist.profiles.name,
        clientEmail: client.profiles.email,
        artistId: artist.id,
        totalAmount: requirement.budget,
        commisionAmount: clientCommisionAmount,
        budget: requirement.budget,
        totalAmount: requirement.budget + clientCommisionAmount
      };

      return formatResponse;
    } catch (error) {
      throw new Error(`Error obtener resumen: ${error.message}`);
    }
  }
}
module.exports = RequirementServices;
