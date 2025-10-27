const { Router } = require('express');
const { matchController } = require('../controllers/index.js');

const router = Router();

/**
 * @swagger
 * /match/all:
 *   get:
 *     summary: Obtiene todos los Match
 *     tags: [Match]
 *     responses:
 *       200:
 *         description: Lista de match obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Match'
 *       500:
 *         description: Error al obtener los Match
 */
router.get('/all', matchController.allMatch);

/**
 * @swagger
 * /match/all-transaction:
 *   get:
 *     summary: Obtiene todas las transacciones realizadas dy no realizadas del match
 *     tags: [Match]
 *     responses:
 *       200:
 *         description: Lista de transacciones obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Match'
 *       500:
 *         description: Error al obtener los Match
 */
router.get('/all-transaction', matchController.allTransactionMatch);

/**
 * @swagger
 * /match/all-client/:clientId:
 *   get:
 *     summary: Obtiene todos los Match de un cliente
 *     tags: [Match]
 *     responses:
 *       200:
 *         description: Lista de match obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Match'
 *       500:
 *         description: Error al obtener los Match
 */
router.get('/all-client/:clientId', matchController.allMatchClient);

/**
 * @swagger
 * /match/all-artist/:artistId:
 *   get:
 *     summary: Obtiene todos los Match de un artista
 *     tags: [Match]
 *     responses:
 *       200:
 *         description: Lista de match obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Match'
 *       500:
 *         description: Error al obtener los Match
 */
router.get('/all-artist/:artistId', matchController.allMatchArtist);

/**
 * @swagger
 * /match/get-one/:matchId:
 *   get:
 *     summary: Obtiene un match segun el id
 *     tags: [Match]
 *     responses:
 *       200:
 *         description: Match obtenido exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Match'
 *       500:
 *         description: Error al obtener el Match
 */
router.get('/get-one/:matchId', matchController.getOneMatch);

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
 *               matchStatusId:
 *                 type: integer
 *               matchId:
 *                 type: integer
 *
 *     responses:
 *       200:
 *         description: Estado del match cambiado correctamente.
 *       404:
 *         description: El estado no pudo ser cambiado.
 *       400:
 *         description: Datos inválidos.
 */
router.post('/create-status', matchController.createNewMatchStatus);
router.post('/create-first-status/:matchId', matchController.createFirstMatchStatus);
router.post('/create-second-status/:matchId', matchController.createSecondMatchStatus);
router.post('/create-third-status/:matchId', matchController.createThirdMatchStatus);
router.post('/create-fourth-status/:matchId', matchController.createFourthMatchStatus);
router.post('/create-fifth-status/:matchId', matchController.createFifthMatchStatus);
router.put('/update-fifth-status/:matchId', matchController.updateFifthMatchStatus);
router.post('/create-match-comment/:matchId', matchController.sendMatchComment);

/**
 * @swagger
 * /match/cancel-match/{matchId}:
 *   put:
 *     summary: Cancela un match por su ID.
 *     tags: [Match]
 *     parameters:
 *       - in: path
 *         name: matchId
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del match a cancelar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               transactionStatusId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Match cancelado exitosamente.
 *       404:
 *         description: No se encontró el match.
 *       500:
 *         description: Error al cancelar el match.
 */
router.put('/cancel-match/:matchId', matchController.cancelMatch);

/**
 * @swagger
 * /match/pay-match/{matchId}:
 *   put:
 *     summary: Marca un match como pagado.
 *     tags: [Match]
 *     parameters:
 *       - in: path
 *         name: matchId
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del match a marcar como pagado.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               transactionStatusId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Match marcado como pagado exitosamente.
 *       404:
 *         description: No se encontró el match.
 *       500:
 *         description: Error al marcar el match como pagado.
 */
router.put('/pay-match/:matchId', matchController.payMatch);

/**
 * @swagger
 * /match/pay-artist/{matchId}:
 *   put:
 *     summary: Marca un pago como realizado al artista para un match.
 *     tags: [Match]
 *     parameters:
 *       - in: path
 *         name: matchId
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del match asociado al pago del artista.
 *     responses:
 *       200:
 *         description: Pago al artista registrado exitosamente.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               transactionStatusId:
 *                 type: integer
 *       404:
 *         description: No se encontró el match.
 *       500:
 *         description: Error al registrar el pago al artista.
 */
router.put('/pay-artist/:matchId', matchController.payArtistMatch);

/**
 * @swagger
 * /match/pay-return/{matchId}:
 *   put:
 *     summary: Procesa la devolución de pago para un cliente.
 *     tags: [Match]
 *     parameters:
 *       - in: path
 *         name: matchId
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del match asociado a la devolución de pago para el cliente.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               transactionStatusId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Devolución de pago procesada exitosamente.
 *       404:
 *         description: No se encontró el match.
 *       500:
 *         description: Error al procesar la devolución de pago.
 */
router.put('/pay-return/:matchId', matchController.payReturnMatch);

/**
 * @swagger
 * /match/delete/{matchId}:
 *   delete:
 *     summary: Elimina un match por su ID.
 *     tags: [Match]
 *     parameters:
 *       - in: path
 *         name: matchId
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del match a eliminar.
 *     responses:
 *       200:
 *         description: Match eliminado exitosamente.
 *       404:
 *         description: No se encontró el match.
 *       500:
 *         description: Error al eliminar el match.
 */
// router.delete("/delete/:matchId", matchController.deleteMatch);

router.post('/create', matchController.createMatch);
router.get('/match-with-transaction/:requirementId/:artistId/:clientId', matchController.getMatchWithTransaction);
router.get('/match-full/:matchId', matchController.getFullMatch);
router.post('/delete-match/:matchId', matchController.deleteMatchAndTransaction);
router.post('/undo-request-match/:matchId', matchController.deleteMatchAndTransaction);
router.post('/transaction-payment', matchController.transactionCreatePayment);
router.post('/payment-confirm/:artistId/:clientId/:requirementId', matchController.transactionCallback);

module.exports = router;
