const Contacto = require('../models/Contacto');

// @desc    Obtener todos los contactos (con búsqueda opcional por nombre)
// @route   GET /api/contactos?nombre=juan
const getContactos = async (req, res) => {
  try {
    const { nombre } = req.query;
    const filtro = nombre
      ? { nombre: { $regex: nombre, $options: 'i' } } // búsqueda insensible a mayúsculas
      : {};

    const contactos = await Contacto.find(filtro).sort({ nombre: 1 });
    res.status(200).json(contactos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener contactos', error: error.message });
  }
};

// @desc    Obtener un contacto por ID
// @route   GET /api/contactos/:id
const getContactoPorId = async (req, res) => {
  try {
    const contacto = await Contacto.findById(req.params.id);

    if (!contacto) {
      return res.status(404).json({ mensaje: 'Contacto no encontrado' });
    }

    res.status(200).json(contacto);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el contacto', error: error.message });
  }
};

// @desc    Crear un nuevo contacto
// @route   POST /api/contactos
const crearContacto = async (req, res) => {
  try {
    const { nombre, telefono, correo, empresa, notas } = req.body;

    const nuevoContacto = new Contacto({ nombre, telefono, correo, empresa, notas });
    const contactoGuardado = await nuevoContacto.save();

    res.status(201).json(contactoGuardado);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ mensaje: 'Datos inválidos', error: error.message });
    }
    res.status(500).json({ mensaje: 'Error al crear el contacto', error: error.message });
  }
};

// @desc    Actualizar un contacto existente
// @route   PUT /api/contactos/:id
const actualizarContacto = async (req, res) => {
  try {
    const contactoActualizado = await Contacto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // devuelve el doc actualizado y valida el schema
    );

    if (!contactoActualizado) {
      return res.status(404).json({ mensaje: 'Contacto no encontrado' });
    }

    res.status(200).json(contactoActualizado);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ mensaje: 'Datos inválidos', error: error.message });
    }
    res.status(500).json({ mensaje: 'Error al actualizar el contacto', error: error.message });
  }
};

// @desc    Eliminar un contacto
// @route   DELETE /api/contactos/:id
const eliminarContacto = async (req, res) => {
  try {
    const contacto = await Contacto.findByIdAndDelete(req.params.id);

    if (!contacto) {
      return res.status(404).json({ mensaje: 'Contacto no encontrado' });
    }

    res.status(200).json({ mensaje: 'Contacto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el contacto', error: error.message });
  }
};

module.exports = {
  getContactos,
  getContactoPorId,
  crearContacto,
  actualizarContacto,
  eliminarContacto,
};
