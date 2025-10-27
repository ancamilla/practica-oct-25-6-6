
const { stadisticsServices } = require('../services/index.js')
const { http } = require('../utils/index')
const services = new stadisticsServices()

async function getStadistics(req, res, next) {
    try {
        const stadistics = await services.getStadistic()
        return http.sendOk(res, `Estadisticas Encontradas`, stadistics)
    } catch (error) {
        next(error)
    }
}

module.exports = {
    getStadistics,
}
