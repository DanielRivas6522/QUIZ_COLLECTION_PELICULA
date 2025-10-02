import mongoose from 'mongoose';

const peliculaSchema = new mongoose.Schema({
  titulo: { type: String, required: true, trim: true },
  genero: { type: [String], required: true, default: [] },
  director: { type: String, required: true, trim: true },
  anio: { type: Number, required: true, min: 1888 },
  duracion: { type: Number, required: true, min: 1 },
  calificacion: { type: Number, required: true, min: 0, max: 10 }
}, {
  collection: 'peliculas',
  timestamps: true
});

// Índices útiles
peliculaSchema.index({ titulo: 1 }, { unique: true });
peliculaSchema.index({ director: 1 });

export default mongoose.model('Pelicula', peliculaSchema);
