const express = require('express');
const router = express.Router();
const {
  getContactos,
  getContactoPorId,
  crearContacto,
  actualizarContacto,
  eliminarContacto,
} = require('../controllers/contactoController');

router.route('/')
  .get(getContactos)      
  .post(crearContacto);   

router.route('/:id')
  .get(getContactoPorId)      
  .put(actualizarContacto)    
  .delete(eliminarContacto);  

module.exports = router;
