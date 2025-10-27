const { Router } = require('express');
const { requirementController } = require('../controllers/index.js');
const { isValidToken } = require('../middleware/jwtHandler.js');

const router = Router();
/**
 * @swagger
 * /requirements/all:
 *   get:
 *     summary: Obtiene todas los requerimientos
 *     tags: [Requirements]
 *     responses:
 *       200:
 *         description: Lista de requerimientos obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/requirements'
 *       500:
 *         description: Error al obtener los requerimientos
 */
router.get('/all', requirementController.getAllRequirements);
router.get('/all-visible', requirementController.getAllVisibleRequirements);

router.get('/filters', requirementController.getValueFilters);

/**
 * @swagger
 * /requirements/get-one/{characteristicId}:
 *   get:
 *     summary: Obtiene un requerimiento por ID.
 *     tags: [Requirements]
 *     parameters:
 *       - name: characteristicId
 *         in: path
 *         description: ID del requerimiento.
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalle del requerimiento.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/requirements'
 */
router.get('/get-one/:requirementId', requirementController.getOneRequirement);

/**
 * @swagger
 * /requirements/get-client/{characteristicId}:
 *   get:
 *     summary: Obtiene los requerimiento del cliente.
 *     tags: [Requirements]
 *     parameters:
 *       - name: clientId
 *         in: path
 *         description: ID del cliente.
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalle del requerimiento.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/requirements'
 */
router.get('/get-client/:clientId', requirementController.getClientRequirement);

/**
 * @swagger
 * /requirements/get-valid:
 *   get:
 *     summary: Obtiene todas los requerimientos validos para la visualizacion
 *     tags: [Requirements]
 *     responses:
 *       200:
 *         description: Lista de requerimientos obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/requirements'
 *       500:
 *         description: Error al obtener los requerimientos
 */
router.get('/get-public', requirementController.getPublicRequirements);

/**
 * @swagger
 * /requirements/change-status/{characteristicId}:
 *   put:
 *     summary: Cambia el estado general de un requerimiento
 *     tags: [Requirements]
 *     parameters:
 *       - in: path
 *         name: requirementId
 *         schema:
 *           type: string
 *         required: true
 *         description: ID del requerimiento
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               requirementStatusId:
 *                 type: integer
 *                 description: id del estado
 *     responses:
 *       200:
 *         description: Estado actualizado exitosamente
 *       404:
 *         description: No se encontró el requerimiento
 *       500:
 *         description: Error al cambiar el estado
 */
router.put('/change-status/:requirementId', requirementController.changeStatusrequirement);

/**
 * @swagger
 * /requirements/update/{requirementId}:
 *   put:
 *     summary: Actualizar un requerimiento.
 *     tags: [Requirements]
 *     parameters:
 *       - name: requirementId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del requerimiento a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               budget:
 *                 type: string
 *               executionTime:
 *                 type: date
 *               consideration:
 *                 type: string
 *               nameContact:
 *                 type: string
 *               emailContact:
 *                 type: string
 *               phoneContact:
 *                 type: string
 *               serviceId:
 *                 type: integer
 *               clientId:
 *                 type: integer
 *               requirementStatusId:
 *                 type: integer
 *
 *     responses:
 *       200:
 *         description: requerimiento actualizado correctamente.
 *       404:
 *         description: requerimiento no encontrado.
 *       400:
 *         description: Datos inválidos.
 */
router.put('/update/:requirementId', requirementController.updaterequirement);

/**
 * @swagger
 * /requirements/create:
 *   put:
 *     summary: crear un requerimiento.
 *     tags: [Requirements]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               budget:
 *                 type: string
 *               executionTime:
 *                 type: date
 *               consideration:
 *                 type: string
 *               nameContact:
 *                 type: string
 *               emailContact:
 *                 type: string
 *               phoneContact:
 *                 type: string
 *               serviceId:
 *                 type: integer
 *               clientId:
 *                 type: integer
 *               requirementStatusId:
 *                 type: integer
 *
 *     responses:
 *       200:
 *         description: requerimiento creado correctamente.
 *       404:
 *         description: requerimiento no encontrado.
 *       400:
 *         description: Datos inválidos.
 */
router.post('/create', requirementController.createRequirement);
router.put('/edit/:requirementId', requirementController.editRequirement);

/**
 * @swagger
 * /requirements/create-question:
 *   post:
 *     summary: Crea una nueva pregunta relacionada con un requerimiento.
 *     tags: [Requirements]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               content:
 *                 type: string
 *                 description: Texto de la pregunta.
 *               profileId:
 *                 type: integer
 *                 description: id del perfil de quien creo la pregunta.
 *               requirementId:
 *                 type: integer
 *                 description: id del requerimiento al que pertenece la pregunta.
 *               order:
 *                 type: integer
 *                 description: orden de la pregunta.
 *               private:
 *                 type: boolean
 *                 description: si es una pregunta publica o privada.
 *     responses:
 *       200:
 *         description: Pregunta creada exitosamente.
 *       400:
 *         description: Datos inválidos.
 *       500:
 *         description: Error al crear la pregunta.
 */
router.post('/create-question', requirementController.createQuestion);

/**
 * @swagger
 * /requirements/create-answer:
 *   post:
 *     summary: Crea una nueva respuesta para una pregunta relacionada con un requerimiento.
 *     tags: [Requirements]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               questionId:
 *                 type: integer
 *                 description: ID de la pregunta a la que se responde.
 *               content:
 *                 type: string
 *                 description: Texto de la respuesta.
 *               profileId:
 *                 type: string
 *                 description: Texto de la respuesta.
 *     responses:
 *       200:
 *         description: Respuesta creada exitosamente.
 *       400:
 *         description: Datos inválidos.
 *       500:
 *         description: Error al crear la respuesta.
 */
router.post('/create-answer', requirementController.createAnswer);

router.put('/update-answer/:answerId', requirementController.updateAnswer);

/**
 * @swagger
 * /requirements/delete/{requirementId}:
 *   delete:
 *     summary: Elimina un requerimiento por su ID.
 *     tags: [Requirements]
 *     parameters:
 *       - in: path
 *         name: requirementId
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del requerimiento a eliminar.
 *     responses:
 *       200:
 *         description: Requerimiento eliminado exitosamente.
 *       404:
 *         description: No se encontró el requerimiento.
 *       500:
 *         description: Error al eliminar el requerimiento.
 */
router.delete('/delete/:requirementId', requirementController.deleteRequirement);

router.post('/create-report', requirementController.createReportRequirement);

router.get('/all-reports', requirementController.getAllReports);

router.get('/get-one-report/:reportId', requirementController.getOneReport);

router.put('/update-report/:reportId', requirementController.updateReport);

router.get('/get-received-paids', isValidToken(['admin']), requirementController.getReceivedPaids);

router.get('/get-pendings-paids', isValidToken(['admin']), requirementController.getPendingPaids);

router.put('/upload-artist-voucher', isValidToken(['admin']), requirementController.uploadVoucher);

router.get('/get-done-paids', isValidToken(['admin']), requirementController.getRealizedPaids);

router.get(
  '/payment-resume/:requirementId/:artistId/:clientId',
  isValidToken(['admin', 'client']),
  requirementController.getPaymentResume
);

router.get('/admin-statistics', isValidToken(['admin']), requirementController.getAdminStatistics);

router.get('/artist-payments/:artistId', requirementController.getArtistPayments);
router.get('/client-payments/:clientId', requirementController.getClientPayments);
router.get(
  '/was-awarded/:requirementId',
  isValidToken(['admin', 'client']),
  requirementController.requirementWasAwarded
);

module.exports = router;
