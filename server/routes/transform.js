const express = require('express');
const router = express.Router();

const { transformText } = require('../controller/TransformController');

router.post('/', transformText);

module.exports = router;
