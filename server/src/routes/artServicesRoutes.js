const { Router } = require('express');
const { artServiceController } = require('../controllers/index.js');

const router = Router();

/**
 * @swagger
 * /art-services/update/{ArtTypeId}:
 *   put:
 *     summary: Actualizar un tipo de arte.
 *     tags: [ArtServices]
 *     parameters:
 *       - name: ArtTypeId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del tipo de arte a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               artName:
 *                 type: string
 *               color:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tipo de arte actualizado correctamente.
 *       404:
 *         description: Tipo de arte no encontrado.
 *       400:
 *         description: Datos inválidos.
 */
router.put('/update/:ArtTypeId', artServiceController.updateArtType);

/**
 * @swagger
 * /art-services/all:
 *   get:
 *     summary: Obtener todos los tipos de arte.
 *     tags: [ArtServices]
 *     responses:
 *       200:
 *         description: Lista de tipos de arte y sus servicios.
 */
router.get('/all', artServiceController.getAllArtType);

/**
 * @swagger
 * /art-services/create:
 *   post:
 *     summary: Crear un nuevo tipo de arte.
 *     tags: [ArtServices]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               artName:
 *                 type: string
 *               color:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tipo de arte creado exitosamente.
 *       400:
 *         description: Datos inválidos o conflicto.
 */
router.post('/create', artServiceController.createArtType);

/**
 * @swagger
 * /art-services/delete/{ArtTypeId}:
 *   delete:
 *     summary: Eliminar un tipo de arte.
 *     tags: [ArtServices]
 *     parameters:
 *       - name: ArtTypeId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del tipo de arte a eliminar.
 *     responses:
 *       200:
 *         description: Tipo de arte eliminado correctamente.
 *       404:
 *         description: Tipo de arte no encontrado.
 */
router.delete('/delete/:ArtTypeId', artServiceController.deleteArtType);

/**
 * @swagger
 * /art-services/update-service/{serviceId}:
 *   put:
 *     summary: Actualizar un servicio.
 *     tags: [ArtServices]
 *     parameters:
 *       - name: serviceId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               artTypeId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Servicio actualizado correctamente.
 *       404:
 *         description: Servicio no encontrado.
 *       400:
 *         description: Datos inválidos.
 */
router.put('/update-service/:serviceId', artServiceController.updateArtService);

/**
 * @swagger
 * /art-services/create-service:
 *   post:
 *     summary: Crear un nuevo servicio.
 *     tags: [ArtServices]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               artTypeId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Servicio creado exitosamente.
 *       400:
 *         description: Datos inválidos.
 */
router.post('/create-service', artServiceController.createArtTypeService);

/**
 * @swagger
 * /art-services/delete-service/{serviceId}:
 *   delete:
 *     summary: Eliminar un servicio.
 *     tags: [ArtServices]
 *     parameters:
 *       - name: serviceId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio a eliminar.
 *     responses:
 *       200:
 *         description: Servicio eliminado correctamente.
 *       404:
 *         description: Servicio no encontrado.
 */
router.delete('/delete-service/:serviceId', artServiceController.deleteArtService);


module.exports = router;
