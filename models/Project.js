// models/Project.js
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    }, // Ej: "calculadora_cientifica.jar"
    description: {
        type: String,
        required: true
    },
    technologies: {
        type: [String], // Un arreglo para guardar ["Java", "Swing", "MVC"]
        required: true
    },
    repoUrl: {
        type: String,
        default: null
    },
    status: {
        type: String,
        default: 'ONLINE' // Puede ser ONLINE, ARCHIVED, IN_PROGRESS...
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Project', projectSchema);