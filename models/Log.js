// models/Log.js
const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'El título es obligatorio']
    },
    excerpt: {
        type: String,
        required: [true, 'El extracto es obligatorio']
    },
    content: {
        type: String, // Aquí irá el contenido completo del post
        required: true
    },
    tag: {
        type: String,
        enum: ['HARDWARE', 'SOFTWARE', 'DATA', 'SYSTEM'],
        default: 'SYSTEM'
    },
    timestamp: {
        type: String, // Ej: "2047.04.12" para mantener tu estética
        required: true
    }
}, {
    timestamps: true // Crea createdAt y updatedAt automáticamente
});

module.exports = mongoose.model('Log', logSchema);