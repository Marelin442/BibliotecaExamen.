import express from 'express';[span_34](start_span)//[span_34](end_span)
import dotenv from 'dotenv';[span_35](start_span)//[span_35](end_span)
import librosRoutes from './routes/libros.js';[span_36](start_span)//[span_36](end_span)
import './db/connection.js'; // Solo para iniciar la conexión

dotenv.config();[span_37](start_span)//[span_37](end_span)

const app = express();[span_38](start_span)//[span_38](end_span)

app.use(express.json());[span_39](start_span)// Middleware para recibir datos JSON[span_39](end_span)
app.use('/libros', librosRoutes);[span_40](start_span)// Asigna las rutas bajo el prefijo /libros[span_40](end_span)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost:${PORT}'); // Usando acentos graves ` `
});