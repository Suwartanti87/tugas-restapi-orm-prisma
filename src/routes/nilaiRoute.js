const express = require('express');
const router = express.Router();

const Controller = require('../controllers/nilaiController');

const {validationBodyNilai} = require('../middlewares/validation');

router.get('/', Controller.getAllNilai);
router.get('/:id', Controller.getNilaiById);
router.post('/', validationBodyNilai, Controller.createNilai);
router.put('/:id', validationBodyNilai,  Controller.updateNilai);
router.delete('/:id', Controller.deleteNilai);

module.exports = router;