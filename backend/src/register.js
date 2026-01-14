const express = require('express');
const router = express.Router();
const registerController = require('../src/registerController');

router.post('/', registerController.handleNewUser);

module.exports = router;
