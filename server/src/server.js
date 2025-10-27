const { boomErrorHandler, logError, handleError } = require('./middleware/ErrorHandler.js');
const express = require('express');
const path = require('path');
const appRoutes = require('../src/routes/AppRoutes');
const cors = require('cors');
const bodyParser = require('body-parser');
const DatabaseInitializer = require('./data/index.js');
//const Brevo = require('sib-api-v3-sdk');
const { CronJob } = require('cron');
const verifyPay = require('./helper/cronjob.js');

// const winston = require('winston');  // Integración con Winston para registrar los errores

// Crear un logger usando Winston
// const logger = winston.createLogger({
// 	level: 'error',
// 	transports: [
// 		new winston.transports.Console(),
// 		new winston.transports.File({ filename: 'error.log' })
// 	]
// });

class Server {
	constructor() {
		this.app = express();
		this.port = process.env.PORT || '3000';
		this.dbConnection();
		this.middleware();
		this.routes();
                //this.configureBrevo();
        }

       /*  configureBrevo() {
                const defaultClient = Brevo.ApiClient.instance;
                const apiKey = defaultClient.authentications['apiKey'];

                if (!process.env.BREVO_API_KEY) {
                        console.warn('BREVO_API_KEY is not defined. Transactional emails will be disabled.');
                        return;
                }

                apiKey.apiKey = process.env.BREVO_API_KEY;
        } */

	staticFiles() {
		this.app.use(express.json());
		this.app.use(express.static(path.join(__dirname, '../../client/dist')));
		this.app.get('*', (req, res) => {
			res.sendFile(path.resolve(__dirname, '../../client/dist', 'index.html'));
		});
	}

	routes() {
		appRoutes(this.app);
		this.staticFiles();
		this.handleErrors();
	}

	middleware() {
		this.app.use(cors());
		this.app.options('*', cors());
		this.app.use(bodyParser.json({ limit: '30mb' }));
	}

	// initializeCronJb() { 
	// 	// const cronExpression = '* * * * *'
	// 	const cronExpression = `* */${process.env.CON_JOB_TIME} * * *`;
	// 	new CronJob(
	// 		cronExpression,
	// 		async () => {
	// 			await verifyPay();
	// 		},
	// 		null,
	// 		true,
	// 		'UTC'
	// 	);
	// }

	dbConnection() {
		try {
			const db = new DatabaseInitializer();
			db.initializeDatabase();
		} catch (error) {
			throw new Error(error);
		}
	}

	handleErrors() {
		// Manejo de errores
		this.app.use(logError);
		this.app.use(boomErrorHandler);
		this.app.use(handleError);
	}

	init() {
		this.app.listen(this.port, () => {
			console.log(`Server on port ${this.port}`);
		});
	}
}

module.exports = Server;