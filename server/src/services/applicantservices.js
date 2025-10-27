const applicantModel = require('../models/requirement/applicantRequirementModel.js');
const applicantStatusModel = require('../models/requirement/applicantStatusModel.js');
const requirementModel = require('../models/requirement/requirementModel.js');
const matchModel = require('../models/match/matchModel.js');
const matchStatusDatesModel = require('../models/match/matchStatusDate.js');
const transactionModel = require('../models/match/transactionModel.js');
const commisionModel = require('../models/match/commisionModel.js');
const servicesModel = require('../models/requirement/serviceModel.js');
const ClientModel = require('../models/users/clientModel.js');

const ProfileModel = require('../models/profile/profileModel');
const ArtistModel = require('../models/users/artistModel');
const SpecialityModel = require('../models/artist/specialityModel');
const StyleModel = require('../models/artist/styleModel');
const FileModel = require('../models/resource/fileModel');
const RegionCoverageModel = require('../models/artist/regionCoverageModel.js');
const ArtistCoverageRegion = require('../models/artist/artistCoverageRegion.js');

const { validateParams } = require('../utils/index.js');
const { Sequelize, Op } = require('sequelize');
const { ReadFiles, createImage, createFiles } = require('../utils/handleFiles.js');
const RequirementModel = require('../models/requirement/requirementModel.js');
const MatchStatus = require('../models/match/matchStatusModel.js');
const ArtistSpeciality = require('../models/artist/artistSpecialityModel.js');
const { sendNewApplicantMail, sendWelcome } = require('../utils/helpers.js');

const parseListField = (rawValue) => {
  if (!rawValue) return [];

  if (Array.isArray(rawValue)) {
    return rawValue.filter((value) => typeof value === 'string' && value.trim().length > 0);
  }

  if (typeof rawValue === 'string') {
    const sanitized = rawValue.trim();

    if (!sanitized) return [];

    try {
      const normalized = sanitized.replace(/'/g, '"');
      const parsed = JSON.parse(normalized);

      if (Array.isArray(parsed)) {
        return parsed
          .map((value) => (typeof value === 'string' ? value.trim() : String(value).trim()))
          .filter((value) => value.length > 0);
      }

      if (parsed) {
        const singleValue = typeof parsed === 'string' ? parsed.trim() : String(parsed).trim();
        return singleValue ? [singleValue] : [];
      }
    } catch (error) {
      return sanitized
        .replace(/^[\[]|[\]]$/g, '')
        .split(',')
        .map((value) => value.replace(/['\"]/g, '').trim())
        .filter((value) => value.length > 0);
    }
  }

  return [];
};

const normalizeProfileImage = (rawProfileImage) => {
  if (!rawProfileImage) {
    return [];
  }

  if (Array.isArray(rawProfileImage)) {
    return rawProfileImage.filter(Boolean);
  }

  if (typeof rawProfileImage === 'string') {
    try {
      const parsed = JSON.parse(rawProfileImage);
      return parsed ? [parsed] : [];
    } catch (error) {
      return [];
    }
  }

  if (typeof rawProfileImage === 'object') {
    return [rawProfileImage];
  }

  return [];
};
class ApplicantService {
  async listPublicArtists() {
    try {
      const artists = await ArtistModel.findAll({
        include: [
          {
            model: ProfileModel,
            as: 'profiles',
            attributes: ['id', 'name', 'lastName', 'email', 'phone', 'profileImage', 'basicProfileComplete'],
            where: { basicProfileComplete: true }
          },
          {
            model: FileModel,
            as: 'files',
            attributes: ['id', 'name', 'data', 'format', 'size']
          }
        ],
        order: [[{ model: ProfileModel, as: 'profiles' }, 'name', 'ASC']]
      });

      const formattedArtists = await Promise.all(
        artists.map(async (artistInstance) => {
          const artist = artistInstance.get({ plain: true });
          const profile = artist.profiles || {};

          let files = Array.isArray(artist.files) ? artist.files : [];

          if (files.length > 0) {
            try {
              files = await ReadFiles(files);
            } catch (error) {
              files = files.map(({ id, name, data, format, size }) => ({
                id,
                name,
                data,
                format,
                size
              }));
            }
          }

          return {
            artistId: artist.id,
            profileId: artist.profileId,
            name: profile.name,
            lastName: profile.lastName,
            email: profile.email,
            phone: profile.phone,
            experience: artist.experience,
            styles: parseListField(artist.styles),
            specialities: parseListField(artist.specialities),
            restrictions: artist.restrictions,
            webUrl: artist.webUrl,
            instagramUrl: artist.instagramUrl,
            facebookUrl: artist.facebookUrl,
            twitterUrl: artist.twitterUrl,
            profileImage: normalizeProfileImage(profile.profileImage),
            files
          };
        })
      );

      return formattedArtists;
    } catch (error) {
      throw new Error(`Error al obtener el directorio de artistas: ${error.message}`);
    }
  }
  async allApplicant(requirementId) {
    try {
      const applicants = await applicantModel.findAll({
        where: { requirementId }
      });
      return applicants;
    } catch (error) {
      throw new Error(`Error al obtener las postulaciones del requerimiento: ${error.message}`);
    }
  }
  
  // async getOne(email) {
  // 	try {
  // 		const profiles = await ProfileModel.findOne({
  // 			where: { email },
  // 			include: [
  // 				{
  // 					model: ArtistModel,
  // 					as: 'artists',
  // 					include: [
  // 						{
  // 							model: FileModel,
  // 							as: 'files'
  // 						},
  // 						// {
  // 						// 	model: SpecialityModel,
  // 						// 	as: 'specialities'
  // 						// },
  // 						{
  // 							model: StyleModel,
  // 							as: 'styles'
  // 						},
  // 						{
  // 							model: RegionCoverageModel,
  // 							as: 'regionCoverages'
  // 						}
  // 					]
  // 				}
  // 			]
  // 		});

  // 		if (!profiles) {
  // 			throw new Error(`Perfil no encontrado`);
  // 		}

  // 		// Transformar profileImage si es necesario

  // 		const processedFiles = await ReadFiles(ArtistModel.files);

  // 		ArtistModel.files = processedFiles;

  // 		if (profiles.profileImage && typeof profiles.profileImage === 'string') {
  // 			const transformedImage = JSON.parse(profiles.profileImage);
  // 			profiles.profileImage = [transformedImage];
  // 		}

  // 		return profiles;
  // 	} catch (error) {
  // 		console.error(error);
  // 		throw new Error('Error al obtener el perfil');
  // 	}
  // }
  async getOne(uid) {
    try {
      const profile = await ProfileModel.findOne({
        where: { uid }
      });

      if (!profile) throw new Error('No se encontró el perfil buscado.');

      const artist = await ArtistModel.findOne({
        where: { profileId: profile.id },
        include: [
          {
            model: FileModel,
            as: 'files'
          }
        ]
      });

      if (!artist) throw new Error('No se encontró el artista buscado.');

      const processedFiles = await ReadFiles(artist.files);

      if (profile.profileImage && typeof profile.profileImage === 'string') {
        const transformedImage = [JSON.parse(profile.profileImage)];
        profile.profileImage = transformedImage;
      }
      const artistData = {
        profileId: profile.id,
        name: profile.name,
        lastName: profile.lastName,
        email: profile.email,
        phone: profile.phone,
        profileImage: profile.profileImage,
        bank: profile.bank,
        typeAccount: profile.typeAccount,
        accountNumber: profile.accountNumber,
        companyActive: profile.companyActive,
        companyName: profile.companyName,
        companyRut: profile.companyRut,
        rut: profile.rut,
        styles: artist.styles,
        specialities: artist.specialities,
        experience: artist.experience,
        regionCoverages: artist.regionCoverages,
        restrictions: artist.restrictions,
        twitterUrl: artist.twitterUrl,
        instagramUrl: artist.instagramUrl,
        facebookUrl: artist.facebookUrl,
        nationality: artist.nationality,
        previousWork: artist.previousWork,
        webUrl: artist.webUrl,
        files: processedFiles || []
      };

      return artistData;
    } catch (error) {
      console.error(error);
      throw new Error('Error al obtener el perfil');
    }
  }
  async getOneById(profileId) {
    try {
      const profile = await ProfileModel.findOne({
        where: { id: profileId }
      });

      if (!profile) throw new Error('No se encontró el perfil buscado.');

      const artist = await ArtistModel.findOne({
        where: { profileId: profile.id },
        include: [
          {
            model: FileModel,
            as: 'files'
          }
        ]
      });

      if (!artist) throw new Error('No se encontró el artista buscado.');

      const processedFiles = await ReadFiles(artist.files);

      if (profile.profileImage && typeof profile.profileImage === 'string') {
        const transformedImage = [JSON.parse(profile.profileImage)];
        profile.profileImage = transformedImage;
      }
      const artistData = {
        profileId: profile.id,
        name: profile.name,
        lastName: profile.lastName,
        email: profile.email,
        phone: profile.phone,
        profileImage: profile.profileImage,
        bank: profile.bank,
        typeAccount: profile.typeAccount,
        specialities: artist.specialities,
        companyActive: profile.companyActive,
        companyName: profile.companyName,
        companyRut: profile.companyRut,
        rut: profile.rut,
        styles: artist.styles,
        experience: artist.experience,
        regionCoverages: artist.regionCoverages,
        restriction: artist.restrictions,
        twitterUrl: artist.twitterUrl,
        instagramUrl: artist.instagramUrl,
        facebookUrl: artist.facebookUrl,
        files: processedFiles || []
      };

      return artistData;
    } catch (error) {
      console.error(error);
      throw new Error('Error al obtener el perfil');
    }
  }

  async updateArtist({ id, data }) {
    // Buscar el perfil del usuario
    const profile = await ProfileModel.findByPk(id);
    if (!profile) {
      throw new Error(`Perfil no encontrado.`);
    }

    // Validar que el nuevo rut no pertenezca a otro usuario
    if (data.rut) {
      const existingRut = await ProfileModel.findOne({
        where: { rut: data.rut, id: { [Op.ne]: id } }
      });

      if (existingRut) {
        throw new Error('El RUT ya está en uso por otro usuario.');
      }
    }

    // Validar que el nuevo email no pertenezca a otro usuario
    if (data.email) {
      const existingEmail = await ProfileModel.findOne({
        where: { email: data.email, id: { [Op.ne]: id } }
      });

      if (existingEmail) {
        throw new Error('El Email ya está en uso por otro usuario.');
      }
    }

    // Verificar y crear imágenes si es necesario
    if (
      data.profileImage &&
      data.profileImage.length > 0 &&
      !data.profileImage[0].data.includes(
        'https://creatimatch-bucket-s3.s3.us-east-2.amazonaws.com'
      )
    ) {
      data.profileImage = await createImage(data.profileImage[0], 'profile');
    }

    if (data.email && data.name) {
      data.basicProfileComplete = true;
    }

    const {
      name,
      lastName,
      phone,
      email,
      rut,
      profileImage,
      companyName,
      companyRut,
      typeAccount,
      accountNumber,
      bank,
      companyActive,
      basicProfileComplete
    } = data;

    if (!profile.firstEditDone) {
      await sendWelcome(data.name, data.email);
    }

    // Actualizamos el perfil del usuario
    const updatedProfile = await profile.update({
      name,
      lastName,
      phone,
      email,
      rut,
      profileImage,
      companyName,
      companyRut,
      typeAccount,
      accountNumber,
      bank,
      companyActive,
      basicProfileComplete,
      firstEditDone: true
    });

    // Buscar el artista asociado al perfil
    const artist = await ArtistModel.findOne({ where: { profileId: id } });

    const {
      experience,
      instagramUrl,
      facebookUrl,
      twitterUrl,
      restrictions,
      regionCoverages,
      specialities,
      styles,
      webUrl,
      nationality,
      previousWork,
      files
    } = data;

    // Actualizar los datos del artista
    const updatedArtist = await artist.update({
      experience,
      instagramUrl,
      facebookUrl,
      twitterUrl,
      restrictions,
      webUrl,
      regionCoverages,
      specialities,
      nationality: nationality[0],
      previousWork,
      styles
    });

    await createFiles(files, 3, artist.id);

    // Retornar los modelos actualizados
    return {
      updatedProfile,
      updatedArtist
    };
  }

  async getApplicant(artistId) {
    try {
      const applicants = await applicantModel.findAll({
        where: { artistId },
        include: [
          {
            model: requirementModel,
            as: 'requirements',
            include: [{ model: servicesModel, as: 'services', attributes: ['name'] }]
          },
          {
            model: applicantStatusModel,
            as: 'applicantStatus',
            attributes: ['name']
          }
        ]
      });

      // por cada formatear respuesta applicants
      // applicant.requirements.name
      // applicant.requirements.services.name
      // applicant.requirements.budget
      // applicant.requirements.regionName
      // applicant.requirements.communeName
      // applicant.requirements.estimatedTime
      // applicant.requirements.awardDate
      // applicant.requirements.id
      // applicant.applicantStatus.name

      return applicants.map((applicant) => ({
        requirementId: applicant.requirements.id,
        requirementName: applicant.requirements.name,
        serviceName: applicant.requirements.services.name,
        applicantStatusName: applicant.applicantStatus.name,
        budget: applicant.requirements.budget,
        regionName: applicant.requirements.regionName,
        communeName: applicant.requirements.communeName,
        estimatedTime: applicant.requirements.estimatedTime,
        awardDate: applicant.requirements.awardDate
      }));
    } catch (error) {
      throw new Error(`Error al obtener las postulaciones del requerimiento: ${error.message}`);
    }
  }
  async getMatches(artistId) {
    try {
      const applicants = await matchModel.findAll({
        where: { artistId, clientPaid: true },
        include: [
          {
            model: matchStatusDatesModel,
            as: 'matchstatusDates',
            where: { enableStatus: true },
            include: [
              {
                model: MatchStatus,
                as: 'MatchStatus'
              }
            ]
          },
          {
            model: requirementModel,
            as: 'requirements',
            include: [{ model: servicesModel, as: 'services' }]
          }
        ]
      });

      const formatData = applicants.map((app) => {
        const plainApp = app.get({ plain: true }); // Convierte a objeto plano
        return {
          ...plainApp,
          matchStatusName: plainApp.matchstatusDates[0]?.MatchStatus?.name || null
        };
      });

      return formatData;
    } catch (error) {
      throw new Error(`Error al obtener las postulaciones del requerimiento: ${error.message}`);
    }
  }
  async getIsMatch(requirementId, artistId) {
    try {
      const response = {
        isMatch: false,
        isActiveTransaction: false,
        matchId: null
      };

      const artist = await ArtistModel.findOne({ where: { profileId: artistId } });
      if (!artist) {
        throw new Error(`No se encontró el artista con profileiD ${artistId}`);
      }

      const req = await requirementModel.findOne({ where: { id: requirementId } });

      if (!req) {
        throw new Error(`No se encontró el requerimiento con ID ${requirementId}`);
      }

      if (req.requirementStatusId === 3) {
        response.isMatch = true;
        return response;
      }

      const match = await matchModel.findOne({
        where: { requirementId },
        include: [{ model: transactionModel, as: 'transactions' }]
      });

      if (!match) {
        return response;
      } else {
        response.isMatch = true;
      }
      if (match.clientPaid === true) {
        response.isMatch = true;
      } else if (match.artistId == artist.id) {
        response.isActiveTransaction = true;
        response.isMatch = true;
        response.matchId = match.id;
      }

      return response;
    } catch (error) {
      throw new Error(`Error al obtener las postulaciones del requerimiento: ${error.message}`);
    }
  }

  async createMatch(artistId, requirementId) {
    try {
      const applicant = await applicantModel.findOne({
        where: { artistId, requirementId }
      });
      if (!applicant) throw new Error('No se encontró el artista para el requerimiento.');

      const requirement = await requirementModel.findByPk(requirementId, {
        include: [
          {
            model: commisionModel,
            as: 'commisions'
          }
        ]
      });
      if (!requirement) throw new Error('El requerimiento no existe.');

      await requirement.update({ requirementStatusId: 3 });

      const updateApplicant = await applicant.update({ applicantStatusId: 2 });
      const otherApplicants = await applicantModel.findAll({
        where: { artistId: { [Op.ne]: artistId }, requirementId }
      });
      if (otherApplicants.length > 0) {
        await Promise.all(
          otherApplicants.map((otherApplicant) => otherApplicant.update({ applicantStatusId: 3 }))
        );
      }

      const newMatch = await matchModel.create({
        artistId,
        clientId: requirement.clientId,
        matchStatusId: 1,
        requirementId: requirement.id,
        sendPay: false
      });

      await matchStatusDatesModel.create({
        enableStatus: true,
        matchStatusId: 1,
        matchId: newMatch.id
      });

      const mountCommision = requirement.budget * (requirement.commisions.percent / 100);
      const mountArtist = requirement.budget - mountCommision;

      await transactionModel.create({
        matchId: newMatch.id,
        transactionStatusId: 1,
        commisionId: requirement.commisionId,
        isPayArtist: false,
        mountArtist,
        mountCommision,
        payType: 1
      });

      // TODO: enviar correo a los que no han sido seleccionados
      return updateApplicant;
    } catch (error) {
      throw new Error(`Error al realizar el match con el artista: ${error.message}`);
    }
  }

  async createApplicant({ requirementId, artistId, applicantStatusId }) {
    try {
      const requirement = await requirementModel.findByPk(requirementId, {
        include: [
          { model: ClientModel, as: 'clients', include: [{ model: ProfileModel, as: 'profiles' }] }
        ]
      });
      if (!requirement) {
        throw new Error(`No se encontró elrequirement`);
      }

      const artist = await ArtistModel.findByPk(artistId, {
        include: [{ model: ProfileModel, as: 'profiles' }]
      });
      if (!artist) {
        throw new Error(`No se encontró artist`);
      }

      const newApplicant = await applicantModel.create({
        requirementId,
        artistId,
        applicantStatusId
      });

      const updateReq = await RequirementModel.findOne({ where: { id: requirementId } });

      if (updateReq) {
        if (updateReq.requirementStatusId == 1) {
          updateReq.update({ requirementStatusId: 2 });
        }
      }
      //clietName artisName requirementName
      await sendNewApplicantMail(
        requirement.clients.profiles.name,
        requirement.clients.profiles.email,
        artist.profiles.name,
        requirement.name
      );

      return newApplicant;
    } catch (error) {
      throw new Error(`Error al crear la postulación: ${error.message}`);
    }
  }

  async deleteApplicant(applicantId) {
    try {
      const checkApplicant = await applicantModel.findByPk(applicantId);
      if (!checkApplicant) throw new Error('No se encontró la postulación.');
      const checkRequirement = await requirementModel.findByPk(checkApplicant.requirementId);
      if (checkRequirement.requirementStatusId === 3)
        throw new Error('La postulación no puede ser aliminada porque esta en estado Match.');
      await checkApplicant.destroy();
      return checkApplicant;
    } catch (error) {
      throw new Error(`Error al eliminar la postulación: ${error.message}`);
    }
  }

  async allTransactions(artistId) {
    try {
      let checkStatusMatch = [];
      const checkMatch = await matchModel.findAll({ where: { artistId } });
      if (checkMatch.length > 0) {
        const matchIds = checkMatch.map((match) => match.id);
        checkStatusMatch = await matchStatusDatesModel.findAll({
          where: {
            matchId: matchIds,
            matchStatusId: 4
          },
          include: [
            {
              model: matchModel,
              as: 'matchs',
              include: [
                {
                  model: transactionModel,
                  as: 'transactions',
                  where: { transactionStatusId: 2 }
                },
                {
                  model: requirementModel,
                  as: 'requirements'
                }
              ]
            }
          ]
        });
      }
      return checkStatusMatch;
    } catch (error) {
      throw new Error(
        `Error al obtener el registro de transacciones del artista: ${error.message}`
      );
    }
  }
}

module.exports = ApplicantService;