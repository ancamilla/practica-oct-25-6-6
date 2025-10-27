const { Sequelize } = require('sequelize');
const setupModels = require('../models/index.js');

class DatabaseInitializer {
	constructor() {
		const dbConfig = {
			uri: process.env.DATABASE_URL || ''
		};

		const environment = process.env.NODE_ENV;

		const sequelizeConfig = {
			logging: console.log,
			dialect: 'postgres',
			dialectOptions: {}
		};

		if (environment == 'production') {
			sequelizeConfig.dialectOptions.ssl = {
				require: true,
				rejectUnauthorized: false
			};
		}

		this.sequelize = new Sequelize(dbConfig.uri, sequelizeConfig);
		setupModels(this.sequelize);
	}

	async initializeDatabase() {
		try {
			await this.sequelize.authenticate();
		} catch (error) {
			console.error('Error connecting to the database:', error.message);
			throw error;
		}
	}
}

module.exports = DatabaseInitializer;
