const { Sequelize, Op } = require('sequelize');
const path = require('path');

const profileRoleModel = require('../models/profile/profileRoleModel.js');
const ProfileModel = require('../models/profile/profileModel');
const ArtistModel = require('../models/users/artistModel.js');
const AdminModel = require('../models/users/adminModel.js');
const ClientModel = require('../models/users/clientModel.js');
const FeedbackModel = require('../models/profile/feedbackModel.js');
const ProfileStatus = require('../models/profile/profileStatusModel.js');
const RoleModel = require('../models/role/RoleModel');
const MatchModel = require('../models/match/matchModel.js');
// const { readFile, uploadFileToS3 } = require(path.resolve(__dirname, '../storage/s3'));
const { http, validateParams, helpers } = require('../utils/index.js');
const bcrypt = require('bcryptjs');
const { generateToken } = require('../middleware/jwtHandler.js');
const { createFiles, createImage, readImage } = require('../utils/handleFiles');
const ProfileRole = require('../models/profile/profileRoleModel.js');
const { boom } = require('@hapi/boom');
const Requirement = require('../models/requirement/requirementModel.js');
const ServiceModel = require('../models/requirement/serviceModel.js');
const MatchStatusDate = require('../models/match/matchStatusDate.js');
const MatchStatus = require('../models/match/matchStatusModel.js');
const RequirementModel = require('../models/requirement/requirementModel.js');
const requirementStatusModel = require('../models/requirement/requirementStatusModel.js');
const applicantModel = require('../models/requirement/applicantRequirementModel.js');
const applicantStatusModel = require('../models/requirement/applicantStatusModel.js');
const TransactionModel = require('../models/match/transactionModel.js');
const { sendWelcome } = require('../utils/helpers.js');

class ProfileServices {
  async getAll() {
    try {
      const profiles = await ProfileModel.findAll({
        attributes: [
          'id',
          'name',
          'email',
          'last_name',
          'profile_status_id',
          'company_active',
          'company_name'
        ]
      });
      return profiles;
    } catch (error) {
      throw error;
    }
  }

  async getStatus() {
    try {
      const profileStatus = await ProfileStatus.findAll();
      return profileStatus;
    } catch (error) {
      throw error;
    }
  }

  async check(uid) {
    try {
      const profiles = await ProfileModel.findOne({
        where: { uid },
        include: [
          {
            model: RoleModel,
            as: 'roles',
            attributes: ['id', 'name']
          }
        ]
      });

      if (profiles && profiles.profileImage && typeof profiles.profileImage == 'string') {
        const transformedImage = JSON.parse(profiles.profileImage);
        profiles.profileImage = [transformedImage];
      }

      return profiles;
    } catch (error) {
      throw error;
    }
  }
  async checkAdmin(email) {
    try {
      const profiles = await ProfileModel.findOne({
        where: { email },
        include: [
          {
            model: RoleModel,
            as: 'roles',
            attributes: ['id', 'name']
          }
        ]
      });

      if (profiles && profiles.profileImage && typeof profiles.profileImage == 'string') {
        const transformedImage = JSON.parse(profiles.profileImage);
        profiles.profileImage = [transformedImage];
      }

      return profiles;
    } catch (error) {
      throw error;
    }
  }

  async getSingle(id, typeId) {
    const includeOptions = [];
    if (typeId === 1) {
      const checkAdmin = await AdminModel.findOne({ where: { profileId: id } });
      if (!checkAdmin) throw new Error('No se encontro un administrador para este perfil');
      includeOptions.push({ model: AdminModel, as: 'admins' });
    } else if (typeId === 2) {
      const chekcClient = await ClientModel.findOne({
        where: { profileId: id }
      });
      if (!chekcClient) throw new Error('No se encontro un Cliente para este perfil');
      includeOptions.push({
        model: ClientModel,
        as: 'clients'
      });
    } else if (typeId === 3) {
      const chekcArtist = await ArtistModel.findOne({
        where: { profileId: id }
      });
      if (!chekcArtist) throw new Error('No se encontro un Artista para este perfil');
      includeOptions.push({ model: ArtistModel, as: 'artists' });
    } else {
      throw new Error('Tipo de perfil no reconocido.');
    }

    const checkType = await ProfileModel.findByPk(id, {
      include: includeOptions
    });

    const profileImage = [];

    profileImage.push(await readImage(checkType.profileImage));

    checkType.profileImage = profileImage;

    return checkType;
  }

  async getProfilesType(typeId) {
    const noActionEmails = ['creatimatch@gmail.com', 'mauricio@atixlab.com']; // Lista de correos

    let client;
    if (typeId === 1) {
      client = await AdminModel.findAll({
        attributes: ['id'],
        include: [
          {
            model: ProfileModel,
            as: 'profiles',
            attributes: [
              'id',
              'name',
              'email',
              'last_name',
              'profile_status_id',
              'company_active',
              'company_name',
              'uid'
            ],
            include: [
              {
                model: ProfileStatus,
                as: 'profileStatus',
                attributes: ['id', 'name']
              }
            ],
            order: [['id', 'ASC']] // 🔹 Ordenar perfiles de menor a mayor por ID
          }
        ],
        order: [['id', 'ASC']] // 🔹 Ordenar administradores de menor a mayor por ID
      });

      client = client.map((admin) => {
        const adminJson = admin.toJSON(); // Convierte a objeto plano

        if (adminJson.profiles) {
          return {
            ...adminJson.profiles,
            noAction: noActionEmails.includes(adminJson.profiles.email)
          };
        }

        return adminJson;
      });
    } else if (typeId === 2) {
      client = await ClientModel.findAll({
        attributes: ['id'],
        include: [
          {
            model: ProfileModel,
            as: 'profiles',
            attributes: [
              'id',
              'name',
              'email',
              'last_name',
              'profile_status_id',
              'company_active',
              'company_name',
              'uid'
            ],
            include: [
              {
                model: ProfileStatus,
                as: 'profileStatus',
                attributes: ['id', 'name']
              }
            ],
            order: [['id', 'ASC']] // 🔹 Ordenar perfiles de menor a mayor por ID
          }
        ],
        order: [['id', 'ASC']] // 🔹 Ordenar clientes de menor a mayor por ID
      });
    } else if (typeId === 3) {
      client = await ArtistModel.findAll({
        attributes: ['id'],
        include: [
          {
            model: ProfileModel,
            as: 'profiles',
            attributes: [
              'id',
              'name',
              'email',
              'last_name',
              'profile_status_id',
              'company_active',
              'company_name',
              'uid'
            ],
            include: [
              {
                model: ProfileStatus,
                as: 'profileStatus',
                attributes: ['id', 'name']
              }
            ],
            order: [['id', 'ASC']] // 🔹 Ordenar perfiles de menor a mayor por ID
          }
        ],
        order: [['id', 'ASC']] // 🔹 Ordenar artistas de menor a mayor por ID
      });
    } else {
      throw new Error('Tipo de perfil no reconocido.');
    }

    return client;
  }

  async createBasicProfile(data) {
    const { name, email, password, confirmPassword, roleId = 0, profileStatusId = 1 } = data;
    const salt = bcrypt.genSaltSync(10);

    const checkUser2 = await ProfileModel.findOne({ where: { email } });
    if (checkUser2) throw new Error(`La cuenta ya se encuentra registrada`);

    if (!validateParams.isValidEmail(email))
      throw new Error(`El email no cumple con el formato correcto`);
    if (!validateParams.arePasswordsEqual(password, confirmPassword))
      throw new Error(`La contraseña no coincide`);
    const validation = validateParams.validateFormData(name);
    if (!validation.valid) throw new Error(`${validation.error}`);
    const checkUser = await ProfileModel.findOne({ where: { email } });
    if (checkUser) throw new Error(`El correo ya se encuentra registrado`);

    var hashedPassword = bcrypt.hashSync(password, salt);

    const newUser = await ProfileModel.create({
      ...data,
      loginWithSocialMedia: false,
      profileStatusId,
      password: hashedPassword
    });

    if (roleId !== 0) {
      await profileRoleModel.create({
        profileId: newUser.id,
        roleId
      });
    }

    return newUser;
  }

  async createBasicProfileByProvider({ uid, name, provider }) {
    const checkUser = await ProfileModel.findOne({ where: { uid: uid } });
    if (checkUser) throw new Error(`El correo ya se encuentra registrado`);

    if (
      uid == null ||
      uid == '' ||
      name == null ||
      name == '' ||
      provider == null ||
      provider == ''
    )
      throw new Error(`Faltan datos para crear el perfil`);

    const profileData = {
      name: name,
      uid,
      provider,
      profileStatusId: 1
    };

    const newUser = await ProfileModel.create(profileData);

    return newUser;
  }

  async createAdminInvitation(body) {
    const { resend, name, email } = body;

    if (!validateParams.isValidEmail(email)) throw new Error('Perfil no encontrado');
    const validation = validateParams.validateFormData(name);
    if (!validation.valid) throw new Error(`${validation.error}`);

    try {
      const roleId = 1;
      let token;
      let newUser;
      const checkUser = await ProfileModel.findOne({
        where: { email },
        include: [{ model: AdminModel, as: 'admins' }]
      });
      if (!resend) {
        if (checkUser) throw new Error('El correo ya se encuentra registrado');
        newUser = await ProfileModel.create({
          profileStatusId: 3,
          loginWithSocialMedia: true,
          ...body
        });
        await profileRoleModel.create({ profileId: newUser.id, roleId });
        token = await helpers.generateInvitationalToken(
          email,
          roleId,
          name,
          newUser.id,
          newUser.profileStatusId
        );
        await AdminModel.create({ profileId: newUser.id, token });
      } else {
        token = checkUser.Admin[0].token;
        newUser = checkUser;
      }

      await helpers.sendMail(email, token, name, email, roleId);
      return newUser;
    } catch (error) {
      throw error;
    }
  }
  async getArtistId(profileId) {
    try {
      const profileExists = await ProfileModel.findByPk(profileId);
      if (!profileExists) {
        throw new Error('El perfil no existe');
      }

      const artist = await ArtistModel.findOne({
        where: { profileId }
      });

      if (!artist) {
        throw new Error('No se encontró un artista asociado a este perfil');
      }

      return artist.id; // Devuelve el artistId
    } catch (error) {
      throw new Error(`Error al encontrar el id del artista: ${error.message}`);
    }
  }

  async createPerfilType(body, typeId) {
    try {
      const { profileId } = body;
      let newUser;
      const checkProfile = await ProfileModel.findByPk(profileId);
      if (!checkProfile) throw new Error('Perfil no encontrado');

      if (typeId === 1) {
        await profileRoleModel.create({
          profileId,
          roleId: 1
        });

        newUser = await AdminModel.create(body);
      } else if (typeId === 2) {
        await profileRoleModel.create({
          profileId,
          roleId: 2
        });
        newUser = await ClientModel.create({ profileId });
      } else if (typeId === 3) {
        await profileRoleModel.create({
          profileId,
          roleId: 3
        });
        newUser = await ArtistModel.create(body);
      } else {
        throw new Error('Tipo de perfil no reconocido.');
      }

      const token = await generateToken(
        checkProfile.id,
        checkProfile.uid,
        checkProfile.name,
        checkProfile.lastName,
        checkProfile.email,
        typeId == 1 ? 'admin' : typeId == 2 ? 'client' : 'artist',
        checkProfile.profileStatusId,
        checkProfile.profileImage,
        checkProfile.basicProfileComplete,
        checkProfile.onBoardingComplete
      );

      const formattedUser = {
        id: newUser.id,
        profileId: checkProfile.id,
        name: checkProfile.name,
        lastName: checkProfile.lastName,
        email: checkProfile.email,
        roleId: typeId,
        basicProfileComplete: checkProfile.basicProfileComplete,
        onBoardingComplete: checkProfile.onBoardingComplete,
        token
      };

      // const profile = await ProfileModel.update({ basicProfileComplete: true }, { where: { id: newUser.profileId } })
      return formattedUser;
    } catch (error) {
      throw new Error(`Error al crear el tipo del perfil: ${error}`);
    }
  }

  async loginAccess(body) {
    const { email, password } = body;
    const user = await ProfileModel.findOne({
      where: { email },
      include: [
        {
          model: RoleModel,
          as: 'roles'
        }
      ]
    });

    if (!user) throw new Error('Usuario no encontrado');

    if (user.loginWithSocialMedia) throw new Error('Error en el metodo de login.');

    if (user.profileStatusId === 2)
      throw new Error('Esta cuenta esta inactiva. Por favor comuniquese con el administrador.');
    const validation = validateParams.validateFormData(body);
    if (!validation.valid) throw new Error(`${validation.error}`);

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) throw new Error('Contraseña incorrecta');

    if (user.profileStatusId === 3) user.update({ profileStatusId: 1 });
    const token = await generateToken(
      user.id,
      user.uid,
      user.name,
      user.lastName,
      user.email,
      user.roles[0]?.id == 1 ? 'admin' : user.roles[0]?.id == 2 ? 'client' : 'artist',
      user.profileStatusId,
      user.profileImage,
      user.basicProfileComplete,
      user.onBoardingComplete
    );

    return { user, token };
  }

  async loginAccessRS(body) {
    const { uid } = body;

    const profile = await ProfileModel.findOne({
      where: { uid },
      include: [
        {
          model: RoleModel,
          as: 'roles'
        }
      ]
    });

    if (!profile) throw new Error('Usuario no encontrado');
    if (profile.profileStatusId === 2)
      throw new Error('Esta cuenta esta inactiva. Por favor comuniquese con el administrador.');
    if (profile.profileStatusId === 3) profile.update({ profileStatusId: 1 });
    const roleId = profile.roles[0]?.id ? profile.roles[0].id : null;
    const token = await generateToken(
      profile.id,
      profile.uid,
      profile.name,
      profile.lastName,
      profile.email,
      profile.roles[0]?.id == 1 ? 'admin' : profile.roles[0]?.id == 2 ? 'client' : 'artist',
      profile.profileStatusId,
      profile.profileImage,
      profile.basicProfileComplete,
      profile.onBoardingComplete
    );

    let user = null;

    if (roleId == 1) {
      user = await AdminModel.findOne({ where: { profileId: profile.id }, attributes: ['id'] });
    }
    if (roleId == 2) {
      user = await ClientModel.findOne({ where: { profileId: profile.id }, attributes: ['id'] });
    }
    if (roleId == 3) {
      user = await ArtistModel.findOne({ where: { profileId: profile.id }, attributes: ['id'] });
    }

    const formattedprofile = {
      id: user.id,
      uid: profile.uid,
      profileId: profile.id,
      name: profile.name,
      lastName: profile.lastName,
      email: profile.email,
      roleId: roleId,
      basicProfileComplete: profile.basicProfileComplete,
      onBoardingComplete: profile.onBoardingComplete,
      token
    };

    return formattedprofile;
  }

  async loginInvitation(body) {
    const { email, uid } = body;

    const profile1 = await ProfileModel.findOne({
      where: { uid }
    });

    if (profile1) {
      throw new Error('Ya existe una cuenta asociada a este correo con otro rol.');
    }

    const profile = await ProfileModel.findOne({
      where: { email },
      include: [
        {
          model: RoleModel,
          as: 'roles'
        }
      ]
    });

    if (!profile) throw new Error('Usuario no encontrado');
    if (profile.profileStatusId === 2)
      throw new Error('Esta cuenta esta inactiva. Por favor comuniquese con el administrador.');
    if (profile.profileStatusId === 3) profile.update({ profileStatusId: 1 });
    const roleId = profile.roles[0]?.id ? profile.roles[0].id : null;
    const token = await generateToken(
      profile.id,
      profile.uid,
      profile.name,
      profile.lastName,
      profile.email,
      profile.roles[0]?.id == 1 ? 'admin' : profile.roles[0]?.id == 2 ? 'client' : 'artist',
      profile.profileStatusId,
      profile.profileImage,
      profile.basicProfileComplete,
      profile.onBoardingComplete
    );

    let user = null;

    if (roleId == 1) {
      user = await AdminModel.findOne({ where: { profileId: profile.id }, attributes: ['id'] });
    }
    if (roleId == 2) {
      user = await ClientModel.findOne({ where: { profileId: profile.id }, attributes: ['id'] });
    }
    if (roleId == 3) {
      user = await ArtistModel.findOne({ where: { profileId: profile.id }, attributes: ['id'] });
    }

    await profile.update({ uid, provider: 'google' });

    const formattedprofile = {
      id: user.id,
      uid: profile.uid,
      profileId: profile.id,
      name: profile.name,
      lastName: profile.lastName,
      email: profile.email,
      roleId: roleId,
      basicProfileComplete: profile.basicProfileComplete,
      onBoardingComplete: profile.onBoardingComplete,
      uid,
      token
    };

    return formattedprofile;
  }

  async update(id, data, res) {
    const profile = await ProfileModel.findByPk(id);
    if (!profile) throw new Error(res, `Perfil no encontrado`);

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

    const updatedProfile = await profile.update(data);

    return updatedProfile;
  }
  a;

  async updateClient(id, data, res) {
    const profile = await ProfileModel.findByPk(id);
    if (!profile) throw new Error(res, `Perfil no encontrado`);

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

    if (!profile.firstEditDone) {
      await sendWelcome(data.name, data.email);
      data.firstEditDone = true;
    }

    const updatedProfile = await profile.update(data);

    const userId = await ClientModel.findOne({
      where: { profileId: profile.id },
      attributes: ['id']
    });

    const token = await generateToken(
      updatedProfile.id,
      updatedProfile.uid || profile.uid,
      updatedProfile.name,
      updatedProfile.lastName,
      updatedProfile.email,
      'client',
      updatedProfile.profileStatusId,
      updatedProfile.profileImage,
      updatedProfile.basicProfileComplete,
      updatedProfile.onBoardingComplete
    );

    const formattedprofile = {
      id: userId.id,
      uid: profile.uid,
      profileId: profile.id,
      name: data.name,
      lastName: data.lastName,
      email: data.email,
      profileImage: data.profileImage,
      roleId: 2,
      basicProfileComplete: data.basicProfileComplete,
      onBoardingComplete: data.onBoardingComplete,
      token
    };

    return formattedprofile;
  }

  async updateType(id, typeId, body, res) {
    const { files, ...rest } = body;
    let updatedProfile;
    if (typeId === 1) {
      const admin = await AdminModel.findByPk(id);
      if (!admin) throw new Error(`Perfil no encontrdo`);
      updatedProfile = await admin.update(rest);
    } else if (typeId === 2) {
      const client = await ClientModel.findByPk(id);
      if (!client) throw new Error(`Perfil no encontrdo`);
      updatedProfile = await client.update(rest);
    } else if (typeId === 3) {
      const artist = await ArtistModel.findByPk(id);
      if (!artist) throw new Error(`Perfil no encontrado`);
      await createFiles(files, 3, artist.id);
      updatedProfile = await artist.update(rest);
    }

    return updatedProfile;
  }

  async changeStatus(id, body) {
    const profile = await ProfileModel.findByPk(id);
    if (!profile) throw new Error(`Perfil no encontrdo`);
    const changeProfile = await profile.update({
      profileStatusId: body.profileStatusId
    });

    return changeProfile;
  }

  async getAllFeedback() {
    const feedbacks = await FeedbackModel.findAll({
      include: [
        { model: ProfileModel, as: 'profiles' },
        { model: MatchModel, as: 'matchs' }
      ]
    });
    return feedbacks;
  }

  async getFeedbackProfile(profileId) {
    const feedbacksProfile = await FeedbackModel.findAll({
      where: { profileId },
      include: [
        { model: ProfileModel, as: 'profiles' },
        { model: MatchModel, as: 'matchs' }
      ]
    });
    return feedbacksProfile;
  }

  async newFeedback(body) {
    const checkProfile = await ProfileModel.findByPk(body.profileId);
    if (!checkProfile) throw new Error('Perfil no encontrado');

    const checkMatch = await MatchModel.findByPk(body.matchId);
    if (!checkMatch) throw new Error('Match no encontrado');

    const newFeedback = await FeedbackModel.create(body);

    const feedbacks = await FeedbackModel.findAll({
      where: { profileId: body.profileId },
      attributes: ['rating']
    });

    const totalRatings = feedbacks.reduce((sum, feedback) => sum + feedback.rating, 0);
    const averageRating = totalRatings / feedbacks.length;
    const roundedRating = parseFloat(averageRating.toFixed(1));
    await checkProfile.update({
      generalRating: roundedRating
    });

    return newFeedback;
  }
  async adminStatistics() {
    // Obtener todos los requerimientos con sus servicios
    const services = await Requirement.findAll({
      include: [{ model: ServiceModel, as: 'services' }]
    });

    // Obtener todos los usuarios agrupados por roles
    const users = await ProfileModel.findAll({
      include: [
        { model: ArtistModel, as: 'artists' },
        { model: ClientModel, as: 'clients' }
      ]
    });

    // Obtener todos los matches con su estado
    const matchs = await MatchModel.findAll({
      include: [
        {
          model: MatchStatusDate,
          as: 'matchstatusDates',
          where: { enableStatus: true },
          include: [
            {
              model: MatchStatus,
              as: 'MatchStatus',
              attributes: ['name']
            }
          ]
        }
      ]
    });

    const artistCount = await ArtistModel.count();
    const ClientCount = await ClientModel.count();

    // Calcular estadísticas de requerimientos por servicio
    const byService = {};
    services.forEach((req) => {
      const serviceName = req.services.name.toLowerCase();
      byService[serviceName] = (byService[serviceName] || 0) + 1;
    });

    const RequerimentStatistics = [
      {
        total: services.length.toString(),
        byService
      }
    ];

    // Calcular estadísticas de usuarios por roles
    const usersStatistics = [
      {
        total: users.length.toString(),
        byRoles: {
          Artista: artistCount,
          Cliente: ClientCount
        }
      }
    ];

    // Calcular estadísticas de matches por estado
    const byStatus = {};
    matchs.forEach((match) => {
      match.matchstatusDates.forEach((statusDate) => {
        const statusName = statusDate.MatchStatus.name.toLowerCase();
        byStatus[statusName] = (byStatus[statusName] || 0) + 1;
      });
    });

    const MatchesStatistics = [
      {
        total: matchs.length.toString(),
        byStatus
      }
    ];

    return { usersStatistics, RequerimentStatistics, MatchesStatistics };
  }
  async getClientDashboardData(clientId) {
    const dashboardData = await RequirementModel.findAll({
      where: { clientId },
      include: [
        { model: requirementStatusModel, as: 'requirementStatus' },
        {
          model: ServiceModel,
          as: 'services'
        }
      ]
    });

    const reqPublished = await RequirementModel.count({
      where: { clientId }
    });

    const reqActive = await RequirementModel.count({
      where: { clientId },
      include: [{ model: MatchModel, as: 'matchs', where: { closed: false } }]
    });

    const reqClosed = await RequirementModel.count({
      where: { clientId },
      include: [{ model: MatchModel, as: 'matchs', where: { closed: true } }]
    });

    const formatTableData = dashboardData.map((item) => ({
      id: item.id,
      name: item.name,
      serviceName: item.services.name,
      status: item.requirementStatus.name,
      awardDate: item.awardDate
    }));

    return { formatTableData, info: { reqPublished, reqActive, reqClosed } };
  }
  async getArtistDashboardData(artistId) {
    const reqPostulated = await applicantModel.count({
      where: { artistId }
    });

    const reqInMatch = await RequirementModel.count({
      include: [{ model: MatchModel, as: 'matchs', where: { closed: false, artistId } }]
    });

    const reqClosed = await RequirementModel.count({
      include: [{ model: MatchModel, as: 'matchs', where: { closed: true, artistId } }]
    });

    return { reqPostulated, reqInMatch, reqClosed };
  }
  async adminDashboardStatistics() {
    const matches = await MatchModel.findAll({
      include: [{ model: TransactionModel, as: 'transactions' }]
    });

    let totalClientCommisions = 0;
    let totalArtistCommisionPayed = 0;

    matches.forEach((match) => {
      match.transactions.forEach((transaction) => {
        totalClientCommisions += transaction.clientAmount || 0;
        totalArtistCommisionPayed += transaction.ArtistWasPaid
          ? transaction.artistCommisionAmount
          : 0;
      });
    });

    const artistCount = await ArtistModel.count();
    const ClientCount = await ClientModel.count();
    const MatchCount = await MatchModel.count();

    const Statistics = {
      totalArtist: artistCount,
      totalClient: ClientCount,
      totalUsers: artistCount + ClientCount,
      totalMatches: MatchCount,
      totalIncomes: totalClientCommisions
    };

    return Statistics;
  }
}

module.exports = ProfileServices;
