//  const ProfileModel = require('../models/profile/profileModel.js')
const ProfileModel = require('../models/profile/profileModel.js');
const RequirementModel = require('../models/requirement/requirementModel.js');
const MatchModel = require('../models/match/matchModel.js');
const ClientModel = require('../models/users/clientModel.js');
const ArtistModel = require('../models/users/artistModel.js');
const AdminModel = require('../models/users/adminModel.js');
const { Sequelize } = require('sequelize');
const ArtType = require('../models/requirement/artTypeModel.js');

class StadisticService {
	async getStadistic() {
		try {
			const user = {
				totalUsers: 0,
				client: 0,
				artist: 0,
				admin: 0
			};
			user.totalUsers = await ProfileModel.count();
			user.client = await ClientModel.count();
			user.artist = await ArtistModel.count();
			user.admin = await AdminModel.count();

			const totalRequirements = await RequirementModel.count();

			const totalMatches = await MatchModel.count();

			return {
				user,
				totalRequirements,
				totalMatches
			};
		} catch (error) {
			throw new Error(`Error al obtener estadísticas: ${error.message}`);
		}
	}
}

module.exports = StadisticService;
