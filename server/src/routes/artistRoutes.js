const { Router } = require('express');
const { artistsController } = require('../controllers/index.js');

const router = Router();

/**
 * @swagger
 * /artist/all-applicants-requirement:
 *   get:
 *     summary: Obtiene todos artistas postulados al requerimiento
 *     tags: [Artists]
 *     responses:
 *       200:
 *         description: Lista de artistas obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Artists'
 *       500:
 *         description: Error al obtener los artistas
 */
router.get('/all-applicants-requirement/:requirementId', artistsController.allApplicantArtist);

/**
 * @swagger
 * /artist/get-applicants/:artistId:
 *   get:
 *     summary: Obtiene todos los requerimientos postulados a un artista
 *     tags: [Artists]
 *     responses:
 *       200:
 *         description: Lista de requerimientos obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Artists'
 *       500:
 *         description: Error al obtener los artistas
 */
router.get('/get-applicants/:artistId', artistsController.getApplicantArtist);
router.get('/get-matches/:artistId', artistsController.getMatchesArtist);
router.get('/get-is-matches/:requirementId/:artistId', artistsController.getIsMatch);

router.get('/get-artist/:uid', artistsController.getOneArtist);

router.get('/get-artist-by-id/:profileId', artistsController.getOneArtistbyProfileId);

router.put('/update-artist/:id', artistsController.updateArtist);

/**
 * @swagger
 * /artist/create-applicant:
 *   put:
 *     summary: se aplica la postulación del artista para el requerimiento.
 *     tags: [Artists]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               requirementId:
 *                 type: integer
 *               artistId:
 *                 type: integer
 *               applicantStatusId:
 *                 type: integer
 *
 *     responses:
 *       200:
 *         description: postulacion realizada correctamente.
 *       404:
 *         description: no se pudo realizar la postulación.
 *       400:
 *         description: Datos inválidos.
 */
router.post('/create-applicant', artistsController.createApplicantArtist);

/**
 * @swagger
 * /artist/active-match/:artistId:
 *   put:
 *     summary: se selecciona el artista para el requerimiento.
 *     tags: [Artists]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               requirementId:
 *                 type: integer
 *
 *     responses:
 *       200:
 *         description: artista seleccionado exitosamente.
 *       404:
 *         description: no se pudo asignar el artista para el requerimiento.
 *       400:
 *         description: Datos inválidos.
 */
router.put('/active-match/:artistId', artistsController.createMatchArtist);

/**
 * @swagger
 * /artist/delete-applicant/{applicantId}:
 *   delete:
 *     summary: Elimina una postulacion por su ID.
 *     tags: [Artists]
 *     parameters:
 *       - in: path
 *         name: applicantId
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la postulación a eliminar.
 *     responses:
 *       200:
 *         description: postulacion eliminada exitosamente.
 *       404:
 *         description: No se encontró el postulante.
 *       500:
 *         description: Error al eliminar el postulante.
 */
router.delete('/delete-applicant/:applicantId', artistsController.deleteApplicantArtist);

/**
 * @swagger
 * /artist/my-transaction/:artistId:
 *   get:
 *     summary: Obtiene todos las transacciones de un artista.
 *     tags: [Artists]
 *     responses:
 *       200:
 *         description: Lista de transaccione.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Artists'
 *       500:
 *         description: Error al obtener las transacciones
 */
router.get('/my-transaction/:artistId', artistsController.myTransaction);

module.exports = router;
