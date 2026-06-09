// models/Tutorial.js
const mongoose = require('mongoose');

const tutorialSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String, // Aquí irá el HTML completo de tu guía
        required: true
    },
    tags: {
        type: [String], // Ej: ["Java", "JUnit", "Testing"]
        required: true
    },
    level: {
        type: String,
        default: 'INTERMEDIO' // Puede ser BÁSICO, INTERMEDIO, AVANZADO
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Tutorial', tutorialSchema);