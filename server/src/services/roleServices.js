const RoleModel = require('../models/role/RoleModel.js');

class RoleServices {
	async getAll() {
		const roles = await RoleModel.findAll();
		return roles;
	}

	async getSingle(id) {
		const rol = await RoleModel.findByPk(id);
		return rol;
	}
}

module.exports = RoleServices;
