const express = require('express');
const router = express.Router();
const controller = require('../controller/controller');

router.post('/user', controller.createUser);
router.get('/user', controller.getAllUsers);
router.post('/bus', controller.createBus);
router.get('/bus/available/:seat', controller.getAllBusesbySeat);

module.exports = router;