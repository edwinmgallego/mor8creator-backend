// models/Course.js
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    duration: {
        type: String,
        default: '16 semanas'
    },
    syllabus: {
        type: String, // Contenido programático en HTML
        required: true
    },
    status: {
        type: String,
        default: 'ACTIVO' // Opciones: ACTIVO, COMPLETADO, PLANIFICADO
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);