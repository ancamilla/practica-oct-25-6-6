const RoleServices = require('../services/roleServices.js');
const { http } = require('../utils/index');

const services = new RoleServices();

async function getAllRoles(req, res, next) {
	try {
		const roles = await services.getAll();
		if (roles.length === 0) {
			return http.sendOk(res, `No se encontraron roles`, roles);
		} else {
			return http.sendOk(res, `${roles.length} Roles Encontrados`, roles);
		}
	} catch (error) {
		next(error);
	}
}

async function getSingleRole(req, res, next) {
	try {
		const { id } = req.params;
		const rol = await services.getSingle(id);
		if (!rol) {
			return http.badRequest(res, `Rol no encontrdo`);
		} else {
			return http.sendOk(res, 'Rol encontrado', rol);
		}
	} catch (error) {
		next(error);
	}
}

module.exports = {
	getAllRoles,
	getSingleRole
};
