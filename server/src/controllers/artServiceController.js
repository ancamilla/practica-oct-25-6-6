const { ArtistServiceServices } = require('../services/index.js')
const { http } = require('../utils/index')
const services = new ArtistServiceServices()


async function getAllArtType(req, res, next) {
    try {
        const artServices = await services.getAll()
        if (artServices) {
            return http.sendOk(res, `artes y servicios encontrados`, artServices)
        } else {
            return http.sendOk(res, `No se encontraron artes y servicios`, artServices)
        }
    } catch (error) {
        next(error)
    }
}

async function updateArtType(req, res, next) {
    try {
        const ArtTypeId = parseInt(req.params.ArtTypeId)
        const body = req.body
        const updatedartService = await services.update(ArtTypeId, body)
        if (updatedartService) {
            return http.sendOk(res, `artes y servicios Actualizada`, updatedartService)
        } else {
            return http.badRequest(res, `Error al actualizar.`)
        }
    } catch (error) {
        next(error)
    }
}

async function createArtType(req, res, next) {
    try {
        const body = req.body
        const newArt= await services.create(body)
        if (newArt) {
            return http.sendOk(res, `Tipo de arte creado con exito`, newArt)
        } else {
            return http.badRequest(res, `Error al crear.`)
        }
    } catch (error) {
        next(error)
    }
}

async function createArtTypeService(req, res, next) {
    try {
        const body = req.body
        const newartService = await services.createService(body)
        if (newartService) {
            return http.sendOk(res, `Servicio creado con exito`, newartService)
        } else {
            return http.badRequest(res, `Error al crear.`)
        }
    } catch (error) {
        next(error)
    }
}

async function deleteArtType(req, res, next) {
    try {
        const ArtTypeId = parseInt(req.params.ArtTypeId)
        const updatedArtType = await services.delete(ArtTypeId)
        if (updatedArtType) {
            return http.sendOk204(res, `Tipo de Arte Eliminado`)
        } else {
            return http.badRequest(res, `Error al eliminar el Tipo de Arte Eliminado`)
        }
    } catch (error) {
        next(error)
    }
}

async function updateArtService(req, res, next) {
    try {
        const serviceId = parseInt(req.params.serviceId)
        const body = req.body
        const updatedartService = await services.updatesArtService(serviceId, body)
        if (updatedartService) {
            return http.sendOk(res, `servicios Actualizado`, updatedartService)
        } else {
            return http.badRequest(res, `Error al actualizar.`)
        }
    } catch (error) {
        next(error)
    }
}
async function deleteArtService(req, res, next) {
    try {
        const serviceId = parseInt(req.params.serviceId)
        const updatedService = await services.deleteArtService(serviceId)
        if (updatedService) {
            return http.sendOk204(res, `Servicio Eliminado`)
        } else {
            return http.badRequest(res, `Error al eliminar el Servicio Eliminado`)
        }
    } catch (error) {
        next(error)
    }
}

module.exports = {
    getAllArtType,
    createArtType,
    updateArtType,
    deleteArtType,
    updateArtService,
    deleteArtService,
    createArtTypeService
}
