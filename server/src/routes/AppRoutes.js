// archivo de barril para las rutas
const { Router } = require('express')
const path = require('path')
const swaggerUI = require('swagger-ui-express')
const swaggerJsDoc = require('swagger-jsdoc')
const {
	profileRoutes, roleRoutes,
	commisionRoutes, stadisticRoutes,
	characteristicRoutes, requirementRoutes,
	artServicesRoutes, artistRoutes,
	matchRoutes
} = require('./index.js')

const swaggerSpec = {
	definition: {
		openapi: '3.0.0',
		info: {
			title: 'CreatiMatch',
			version: '0.0.',
			description: "Endpoints comienzan con '/api/v1'"
		},
		servers: [
			{
				url:
					process.env.NODE_ENV != 'production'
						? `${process.env.DOC_URL}/api/v1`
						: 'https://creatimatch-app.onrender.com/api/v1'
			}
		]
	},
	apis: [`${path.join(__dirname, './*.js')}`]
};

const appRoutes = (app) => {
	const router = Router()
	app.use('/api/v1', router)
	router.use('/doc', swaggerUI.serve, swaggerUI.setup(swaggerJsDoc(swaggerSpec)))
	router.use('/roles', roleRoutes)
	router.use('/profiles', profileRoutes)
	router.use('/commisions', commisionRoutes)
	router.use('/stadistics', stadisticRoutes)
	router.use('/characteristics', characteristicRoutes)
	router.use('/art-services', artServicesRoutes)
	router.use('/requirements', requirementRoutes)
	router.use('/artist', artistRoutes)
	router.use('/match', matchRoutes)
	router.get('/health', (req, res) => {
		res.json({ ok: true, msg: 'Api Online' })
	})
}

module.exports = appRoutes 
