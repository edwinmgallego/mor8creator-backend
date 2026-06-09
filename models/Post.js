// models/Post.js
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category', // Relación directa con el modelo de categorías
        required: false
    },
    content: {
        type: String, 
        // Aquí se guardará el HTML con tus textos, <img> y los <iframe> de YouTube/Vimeo
        required: true 
    },
    videoUrl: { // Cambiado a videoUrl para coincidir con tu script.js
        type: String,
        default: null,
        required: false
    },
    timestamp: {
        type: String, 
        // ¡Magia activada! Quitamos el "required" y le enseñamos a generar la fecha
        default: () => {
            const date = new Date();
            return date.toISOString().split('T')[0]; // Formato YYYY-MM-DD
        }
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Post', postSchema);