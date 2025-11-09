const express = require('express');
const upload = require('../Config/multer'); 
const { ListarDocumentos,GuardarDocumentos } = require('../controllers/ControlDocumentos');

const router = express.Router();



router.get('/ruoutesDocumentos/listarDocumentos', ListarDocumentos);
router.post('/ruoutesDocumentos/GuardarDocumentos', upload.single('file'), GuardarDocumentos);



module.exports = router;