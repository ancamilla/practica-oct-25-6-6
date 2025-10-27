const { Router } = require('express') 
const { stadistcicsController } = require('../controllers/index.js') 

const router = Router() 

router.get('/dashboard', stadistcicsController.getStadistics)
 

module.exports = router 
