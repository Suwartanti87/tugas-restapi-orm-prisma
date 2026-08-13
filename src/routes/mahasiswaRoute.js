const express = require('express');
const router = express.Router();

const Controller = require('../controllers/mahasiswaController');

const {validationBodyMahasiswa} = require('../middlewares/validation');

router.get('/', Controller.getAllMahasiswa)
router.get('/:id', Controller.getMahasiswaById);
router.post('/', validationBodyMahasiswa, Controller.createMahasiswa);
router.put('/:id', validationBodyMahasiswa, Controller.updateMahasiswa);
router.delete('/:id', Controller.deleteMahasiswa);

module.exports = router;