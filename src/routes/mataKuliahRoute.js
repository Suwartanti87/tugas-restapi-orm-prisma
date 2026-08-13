const express = require('express');
const router = express.Router();

const Controller = require('../controllers/mataKuliahController');

const {validationBodyMataKuliah} = require('../middlewares/validation');

router.get('/', Controller.getAllMatKul);
router.get('/:id', Controller.getMatKulById);
router.post('/', validationBodyMataKuliah,Controller.createMatKul);
router.put('/:id', validationBodyMataKuliah, Controller.updateMatKul);
router.delete('/:id', Controller.deleteMatKul);

module.exports = router;