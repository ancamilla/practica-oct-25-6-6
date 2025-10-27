const { Router } = require('express');
const { characteristicControlle } = require('../controllers/index.js');

const router = Router();

/**
 * @swagger
 * /characteristics/all:
 *   get:
 *     summary: Obtiene todas las características.
 *     tags: [Characteristics]
 *     responses:
 *       200:
 *         description: Lista de características.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/characteristics'
 */
router.get('/all', characteristicControlle.getAllCharacteristics);

/**
 * @swagger
 * /characteristics/get-one/{characteristicId}:
 *   get:
 *     summary: Obtiene una característica por ID.
 *     tags: [Characteristics]
 *     parameters:
 *       - name: characteristicId
 *         in: path
 *         description: ID de la característica.
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalle de la característica.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Characteristic'
 */
router.get('/get-one/:characteristicId', characteristicControlle.getOneCharacteristic);

/**
 * @swagger
 * /characteristics/all:
 *   get:
 *     summary: Obtiene todas las características activas.
 *     tags: [Characteristics]
 *     responses:
 *       200:
 *         description: Lista de características activas.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/characteristics'
 */
router.get('/get-active', characteristicControlle.getActiveCharacteristic);

/**
 * @swagger
 * /characteristics/change-status/{characteristicId}:
 *   put:
 *     summary: Cambia el estado de una característica.
 *     tags: [Characteristics]
 *     parameters:
 *       - name: characteristicId
 *         in: path
 *         description: ID de la característica.
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Característica actualizada.
 */
router.put('/change-status/:characteristicId', characteristicControlle.changeStatusCharacteristic);

/**
 * @swagger
 * /characteristics/create:
 *   post:
 *     summary: Crea una nueva característica.
 *     tags: [Characteristics]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: nombre de la caracteristica
 *     responses:
 *       201:
 *         description: Característica creada exitosamente.
 */
router.post('/create', characteristicControlle.createCharacteristic);

/**
 * @swagger
 * /characteristics/update/{characteristicId}:
 *   put:
 *     summary: Actualiza una característica por ID.
 *     tags: [Characteristics]
 *     parameters:
 *       - name: characteristicId
 *         in: path
 *         description: ID de la característica.
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: nombre de la caracteristica
 *     responses:
 *       200:
 *         description: Característica actualizada.
 */
router.put('/update/:characteristicId', characteristicControlle.updateCharacteristic);

/**
 * @swagger
 * /characteristics/delete/{characteristicId}:
 *   delete:
 *     summary: Elimina una característica por ID.
 *     tags: [Characteristics]
 *     parameters:
 *       - name: characteristicId
 *         in: path
 *         description: ID de la característica.
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Característica eliminada.
 */
router.delete('/delete/:characteristicId', characteristicControlle.deleteCharacteristic);

module.exports = router;
