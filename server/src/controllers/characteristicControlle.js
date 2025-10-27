const { characteristicServices } = require('../services/index.js')
const { http } = require('../utils/index')
const services = new characteristicServices()


async function getAllCharacteristics(req, res, next) {
    try {
        const characteristics = await services.getAll()
        if (characteristics) {
            return http.sendOk(res, `Caracteristica encontrada`, characteristics)
        } else {
            return http.sendOk(res, `Caracteristicas no encontrada`, characteristics)
        }
    } catch (error) {
        next(error)
    }
}

async function getOneCharacteristic(req, res, next) {
    try {
        const characteristicId = parseInt(req.params.characteristicId)
        const characteristics = await services.getOne(characteristicId)
        if (characteristics) {
            return http.sendOk(res, `Característica encontrada`, characteristics)
        } else {
            return http.badRequest(res, `Caracteristica no encontrada`)
        }
    } catch (error) {
        next(error)
    }
}

async function getActiveCharacteristic(req, res, next) {
    try {
        const characteristic = await services.getActive()
        return http.sendOk(res, `Caracteristicaes Activa`, characteristic)
    } catch (error) {
        next(error)
    }
}

// async function activeCharacteristic(req, res, next) {
//     try {
//         const characteristicId = parseInt(req.params.characteristicId)
//         const { activeStatus } = req.body
//         const updatedCharacteristic = await services.active(characteristicId, activeStatus)
//         return http.sendOk(res, `Estado de la Caracteristica Actualizado`, updatedCharacteristic)
//     } catch (error) {
//         next(error)
//     }
// }

async function changeStatusCharacteristic(req, res, next) {
    try {
        const characteristicId = parseInt(req.params.characteristicId)
        const { isActive } = req.body
        const updatedCharacteristic = await services.changeStatus(characteristicId, isActive)
        return http.sendOk(res, `Estado de la Caracteristica Actualizado`, updatedCharacteristic)
    } catch (error) {
        next(error)
    }
}

async function updateCharacteristic(req, res, next) {
    try {
        const characteristicId = parseInt(req.params.characteristicId)
        const body = req.body
        const updatedCharacteristic = await services.update(characteristicId, body)
        if (updatedCharacteristic) {
            return http.sendOk(res, `Caracteristica Actualizada`, updatedCharacteristic)
        } else {
            return http.badRequest(res, `Error al actualizar Caracteristica`)
        }
    } catch (error) {
        next(error)
    }
}

async function createCharacteristic(req, res, next) {
    try {
        const body = req.body
        const newCharacteristic = await services.create(body)
        if (newCharacteristic) {
            return http.sendOk(res, `Caracteristica Creada con exito`, newCharacteristic)
        } else {
            return http.badRequest(res, `Error al crear Caracteristica`)
        }
    } catch (error) {
        next(error)
    }
}

async function deleteCharacteristic(req, res, next) {
    try {
        const characteristicId = parseInt(req.params.characteristicId)
        const updatedCharacteristic = await services.delete(characteristicId)
        if (updatedCharacteristic) {
            return http.sendOk204(res, `Caracteristica Eliminada`)
        } else {
            return http.badRequest(res, `Error al eliminar Caracteristica`)
        }
    } catch (error) {
        next(error)
    }
}


module.exports = {
    getAllCharacteristics,
    getActiveCharacteristic,
    // activeCharacteristic,
    updateCharacteristic,
    createCharacteristic,
    changeStatusCharacteristic,
    getOneCharacteristic,
    deleteCharacteristic
}
