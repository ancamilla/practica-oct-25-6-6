const { Router } = require('express') 
const { roleController } = require('../controllers/index.js') 

const router = Router() 

router.get('/all', roleController.getAllRoles) 

router.get('/:id', roleController.getSingleRole) 

module.exports = router 
