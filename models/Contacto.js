const mongoose = require('mongoose');

const contactoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    telefono: {
      type: String,
      required: [true, 'El teléfono es obligatorio'],
      trim: true,
    },
    correo: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Correo electrónico inválido'],
    },
    empresa: {
      type: String,
      trim: true,
      default: '',
    },
    notas: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model('Contacto', contactoSchema);
