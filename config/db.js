global.crypto = require('crypto'); // Parche de compatibilidad para Node 18
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // El parámetro family: 4 fuerza la resolución por IPv4
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            family: 4
        });
        console.log(`MongoDB Conectado: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error de conexión: ${error.message}`);
        process.exit(1);
    }
};

// Esta es la línea crítica que permite que server.js importe la función
module.exports = connectDB;