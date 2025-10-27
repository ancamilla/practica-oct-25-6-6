const { Router } = require('express');
const { profileController } = require('../controllers/index.js');
const { isValidToken } = require('../middleware/jwtHandler.js');

const router = Router();

/**
 * @swagger
 * /profiles/all:
 *   get:
 *     summary: Obtiene todos los perfiles
 *     tags: [Profiles]
 *     responses:
 *       200:
 *         description: Lista de perfiles obtenida exitosamente
 *       500:
 *         description: Error al obtener los perfiles
 */
router.get('/all', profileController.getAllProfiles);

/**
 * @swagger
 * /profiles/all-status:
 *   get:
 *     summary: Obtiene todos los estados de unperfiles
 *     tags: [Profiles]
 *     responses:
 *       200:
 *         description: Lista de los estados de un perfil obtenida exitosamente
 *       500:
 *         description: Error al obtener los estados de los perfiles
 */
router.get('/all-status', profileController.getAllStatus);

/**
 * @swagger
 * /profiles/check-user/:uid:
 *   get:
 *     summary: Obtiene datos del perfil de un usuario
 *     tags: [Profiles]
 *     responses:
 *       200:
 *         description: Lista de los estados de un perfil obtenida exitosamente
 *       500:
 *         description: Error al obtener los estados de los perfiles
 */
router.get('/check-user/:uid', profileController.getcheckUser);

router.get('/check-admin-user/:email', profileController.getcheckAdminUser);

router.get('/get-artist-id/:profileId', profileController.getArtistId);

/**
 * @swagger
 * /profiles/get-single/{profileId}/{typeId}:
 *   get:
 *     summary: Obtiene un perfil específico por ID y tipo
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: profileId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del perfil
 *       - in: path
 *         name: typeId
 *         required: true
 *         schema:
 *           type: string
 *         description: Tipo del perfil
 *     responses:
 *       200:
 *         description: Perfil obtenido exitosamente
 *       404:
 *         description: Perfil no encontrado
 *       500:
 *         description: Error al obtener el perfil
 */
router.get('/get-single/:profileId/:typeId', profileController.getSingleProfile);

/**
 * @swagger
 * /profiles/get-type/{typeId}:
 *   get:
 *     summary: Obtiene todos los perfiles de un tipo específico
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: typeId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del tipo
 *     responses:
 *       200:
 *         description: Perfiles obtenidos exitosamente
 *       404:
 *         description: Tipo no encontrado
 *       500:
 *         description: Error al obtener los perfiles del tipo
 */
router.get('/get-type/:typeId', isValidToken(['admin']), profileController.getAllProfileType);

/**
 * @swagger
 * /profiles/update/{profileId}:
 *   put:
 *     summary: Actualiza un perfil específico
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: profileId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del perfil a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: Nombre del perfil
 *               name:
 *                 type: string
 *                 description: Nombre del perfil
 *               lastName:
 *                 type: string
 *                 description: Nombre del perfil
 *               profileStatusId:
 *                 type: string
 *                 description: Estado del perfil
 *     responses:
 *       200:
 *         description: Perfil actualizado exitosamente
 *       404:
 *         description: Perfil no encontrado
 *       500:
 *         description: Error al actualizar el perfil
 */
router.put('/update/:profileId', profileController.updateProfile);

router.put('/update-client/:profileId', profileController.updateClientProfile);

/**
 * @swagger
 * /profiles/change-status/{profileId}:
 *   put:
 *     summary: Cambia el estado de un perfil
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: profileId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del perfil
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               profileStatusId:
 *                 type: integer
 *                 description: estado a cambiar
 *     responses:
 *       200:
 *         description: Estado cambiado exitosamente
 *       404:
 *         description: Perfil no encontrado
 *       500:
 *         description: Error al cambiar el estado
 */
router.put('/change-status/:profileId', profileController.changeStatusProfile);

/**
 * @swagger
 * /profiles/send-invitation:
 *   post:
 *     summary: Envía una invitación
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: Correo del destinatario
 *     responses:
 *       200:
 *         description: Invitación enviada exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error al enviar la invitación
 */
router.post('/send-invitation', profileController.sendInvitation);

/**
 * @swagger
 * /profiles/update-user-type/{userTypeId}/{typeId}:
 *   put:
 *     summary: Actualiza el tipo de usuario de un perfil
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: userTypeId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del tipo de usuario
 *       - in: path
 *         name: typeId
 *         required: true
 *         schema:
 *           type: string
 *         description: ir del tipo de usuario (admin,cliente,artista)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rating:
 *                 type: integer
 *                 description:  cambiar el rating del usuario
 *     responses:
 *       200:
 *         description: Tipo de usuario actualizado exitosamente
 *       404:
 *         description: Tipo de usuario no encontrado
 *       500:
 *         description: Error al actualizar el tipo de usuario
 */
router.put('/update-user-type/:userTypeId/:typeId', profileController.updateProfileType);

/**
 * @swagger
 * /profiles/create-type/{typeId}:
 *   post:
 *     summary: Crea un nuevo tipo de perfil
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: typeId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del tipo de perfil
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               profileId:
 *                 type: integer
 *                 description: id del perfil
 *     responses:
 *       201:
 *         description: Tipo de perfil creado exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error al crear el tipo de perfil
 */
router.post('/create-type/:typeId', profileController.createPerfilType);

/**
 * @swagger
 * /profiles/register-rs:
 *   post:
 *     summary: Registra un perfil mediante redes sociales
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: email del perfil
 *               name:
 *                 type: string
 *                 description: nombre del perfil
 *               profileStatusId:
 *                 type: integer
 *                 description: estado del perfil
 *               loginWithSocialMedia:
 *                 type: boolean
 *                 description: registro por redes sociales
 *     responses:
 *       201:
 *         description: Perfil registrado exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error al registrar el perfil
 */
router.post('/register-rs', profileController.registerProfileRS);

router.post('/register-by-provider', profileController.registerProfileByProvider);

/**
 * @swagger
 * /profiles/register-by-provider:
 *   post:
 *     summary: Registra un perfil básico
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: email
 *               password:
 *                 type: string
 *                 description: contraseña
 *               passwordRepeat:
 *                 type: string
 *                 description: contraseña
 *               name:
 *                 type: string
 *                 description: nombre
 *               lastName:
 *                 type: string
 *                 description: apellido
 *               profileStatusId:
 *                 type: integer
 *                 description: estado de creacion
 *               loginWithSocialMedia:
 *                 type: boolean
 *                 description: login de rs o normal
 *     responses:
 *       201:
 *         description: Perfil registrado exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error al registrar el perfil
 */
router.post('/register', profileController.registerProfileBasic);

/**
 * @swagger
 * /profiles/login:
 *   post:
 *     summary: Inicia sesión
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: email de usuario
 *               password:
 *                 type: string
 *                 description: Contraseña
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso
 *       401:
 *         description: Credenciales incorrectas
 *       500:
 *         description: Error al iniciar sesión
 */
router.post('/login', profileController.login);

/**
 * @swagger
 * /profiles/login-rs:
 *   post:
 *     summary: Inicia sesión mediante redes sociales
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               socialNetwork:
 *                 type: string
 *                 description: Red social utilizada para iniciar sesión
 *               userId:
 *                 type: string
 *                 description: ID del usuario en la red social
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso
 *       401:
 *         description: Credenciales incorrectas
 *       500:
 *         description: Error al iniciar sesión
 */
router.post('/login-rs', profileController.loginRS);

router.post('/login-admin-invitation', profileController.loginAdminInvitation);

/**
 * @swagger
 * /profiles/all-feedback:
 *   get:
 *     summary: Obtiene todos los feedback
 *     tags: [Profiles]
 *     responses:
 *       200:
 *         description: Lista de feedback obtenida exitosamente
 *       500:
 *         description: Error al obtener los feedback
 */
router.get('/all-feedback', profileController.allFeedback);

/**
 * @swagger
 * /profiles/feedback-profile/{profileId}:
 *   get:
 *     summary: Obtiene un feedback específico por ID del perfil
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: profileId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del perfil
 *       - in: path
 *         name: typeId
 *         required: true
 *         schema:
 *           type: string
 *         description: Tipo del perfil
 *     responses:
 *       200:
 *         description: Perfil con sus feedback obtenido exitosamente
 *       202:
 *         este usuario no tiene feedback
 *       500:
 *         description: Error al obtener el perfil
 */
router.get('/feedback-profile/:profileId', profileController.getFeedbackByProfileId);

/**
 * @swagger
 * /profiles/create-feedback:
 *   post:
 *     summary: Crea un nuevo feedback para el usuario
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               commentary:
 *                 type: integer
 *                 description: id del perfil
 *               rating:
 *                 type: integer
 *                 description: id del perfil
 *               profileId:
 *                 type: integer
 *                 description: id del perfil
 *               matchId:
 *                 type: integer
 *                 description: id del perfil
 *     responses:
 *       201:
 *         description: feedback creado exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error al crear el feedback de perfil
 */
router.post('/create-feedback', profileController.createFeedback);
router.get('/admin-statistics', profileController.getAdminStatisticsData);

router.get('/client-dashboard/:clientId', profileController.getClientDashboard);
router.get('/artist-dashboard/:artistId', profileController.getArtistDashboard);
router.get(
  '/admin-dashboard',
  isValidToken(['admin']),
  profileController.getAdminDashboardStatisticsData
);

module.exports = router;
