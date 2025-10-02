import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Pelicula from '../models/Pelicula.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/plataforma_streaming';

async function run() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Conectado a MongoDB');

    const filePath = path.resolve(process.cwd(), 'plataforma_streaming.peliculas.json');
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw).map(doc => ({
      titulo: doc.titulo,
      genero: doc.genero,
      director: doc.director,
      anio: doc['año'],
      duracion: doc.duracion,
      calificacion: doc.calificacion
    }));

    await Pelicula.deleteMany({});
    const inserted = await Pelicula.insertMany(data, { ordered: false });
    console.log(`Insertadas ${inserted.length} películas`);
  } catch (err) {
    console.error('Error durante seed:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();
