// models/Category.js
const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    slug: {
        type: String, // Ej: "cursos-java" o "tutoriales-hardware"
        required: true,
        unique: true
    },
    description: String
});

module.exports = mongoose.model('Category', categorySchema);