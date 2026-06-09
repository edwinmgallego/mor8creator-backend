// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// 1. Iniciar conexión a MongoDB Atlas
connectDB();

// 2. INICIALIZACIÓN: Crear la aplicación Express (Este es el paso que faltaba antes de la línea 7)
const app = express();

// 3. Middlewares (Filtros por los que pasa la información)
app.use(cors());
app.use(express.json());

// 4. Enrutamiento (Tus Controladores)
app.use('/api/auth', require('./routes/auth')); // <-- Subsistema de Seguridad Activado
app.use('/api/categories', require('./routes/categories'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/projects', require('./routes/projects')); // <-- ¡Nueva ruta activada!
app.use('/api/tutorials', require('./routes/tutorials')); // <-- ¡Nueva ruta activada!
app.use('/api/messages', require('./routes/messages')); // <-- Canal de comunicaciones abierto
app.use('/api/courses', require('./routes/courses')); // <-- Nodo de cursos enlazado

// Ruta de prueba base
app.get('/', (req, res) => {
    res.send('Buonarroti MK.I API Online - Sistemas Nominales');
});

// 5. Arranque del Servidor
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`[SYS_START] Servidor inicializado en puerto ${PORT}`);
});