const { Router } = require('express');
const { commisionController } = require('../controllers/index.js');
const { isValidToken } = require('../middleware/jwtHandler.js');

const router = Router();

/**
 * @swagger
 * /commisions/all:
 *   get:
 *     summary: Obtiene todas las comisiones
 *     tags: [Commisions]
 *     responses:
 *       200:
 *         description: Lista de comisiones obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Commisions'
 *       500:
 *         description: Error al obtener las comisiones
 */

router.get('/artist/all', commisionController.getAllArtistCommisions);

router.get('/all', isValidToken(['admin','client', 'artist']), commisionController.getAllCommisions);

/**
 * @swagger
 * /commisions/get-active:
 *   get:
 *     summary: Obtiene la comisión activa
 *     tags: [Commisions]
 *     responses:
 *       200:
 *         description: Comisión activa obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Commisions'
 *       404:
 *         description: No se encontró una comisión activa
 *       500:
 *         description: Error al obtener la comisión activa
 */

router.get('/get-active', isValidToken(['admin', 'client', 'artist']), commisionController.getActiveCommision);
router.get(
  '/artist/get-active',
  isValidToken(['admin','client','artist']),
  commisionController.getArtistsActiveCommision
);


/**
 * @swagger
 * /commisions/active-status/{commisionId}:
 *   put:
 *     summary: Cambia el estado activo de una comisión
 *     tags: [Commisions]
 *     parameters:
 *       - in: path
 *         name: commisionId
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la comisión
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               isActive:
 *                 type: boolean
 *                 description: Estado activo
 *     responses:
 *       200:
 *         description: Estado actualizado exitosamente
 *       404:
 *         description: No se encontró la comisión
 *       500:
 *         description: Error al cambiar el estado
 */
router.put(
  '/active-status/:commisionId',
  isValidToken(['admin']),
  commisionController.activeCommision
);

/**
 * @swagger
 * /commisions/change-status/{commisionId}:
 *   put:
 *     summary: Cambia el estado general de una comisión
 *     tags: [Commisions]
 *     parameters:
 *       - in: path
 *         name: commisionId
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la comisión
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               isActive:
 *                 type: boolean
 *                 description: Estado activo
 *     responses:
 *       200:
 *         description: Estado actualizado exitosamente
 *       404:
 *         description: No se encontró la comisión
 *       500:
 *         description: Error al cambiar el estado
 */
router.put('/change-status/:commisionId', commisionController.changeStatusCommision);

/**
 * @swagger
 * /commisions/create:
 *   post:
 *     summary: Crea una nueva comisión
 *     tags: [Commisions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               percent:
 *                 type: string
 *                 description: porcentaje
 *               isActive:
 *                 type: boolean
 *                 description: Estado activo inicial
 *     responses:
 *       201:
 *         description: Comisión creada exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error al crear la comisión
 */
router.post('/create', commisionController.createComission);
router.post('/artist/create', commisionController.createArtistComission);

/**
 * @swagger
 * /commisions/update/{commisionId}:
 *   put:
 *     summary: Actualiza una comisión
 *     tags: [Commisions]
 *     parameters:
 *       - in: path
 *         name: commisionId
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la comisión a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               percent:
 *                 type: integer
 *                 description: la comision
 *               isActive:
 *                 type: boolean
 *                 description: si queda activo o false
 *     responses:
 *       200:
 *         description: Comisión actualizada exitosamente
 *       404:
 *         description: Comisión no encontrada
 *       500:
 *         description: Error al actualizar la comisión
 */
router.put('/update/:commisionId', commisionController.updateCommision);

module.exports = router;
