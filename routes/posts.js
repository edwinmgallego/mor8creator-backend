// routes/posts.js
const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const verifyToken = require('../middleware/authMiddleware');

// GET: Obtener todos los posts con su categoría asociada
router.get('/', async (req, res) => {
    try {
        // populate() trae los datos de la categoría, no solo su ID
        const posts = await Post.find().populate('category', 'name slug').sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Crear un nuevo post
router.post('/', verifyToken, async (req, res) => {
    const post = new Post({
        title: req.body.title,
        category: req.body.category, // Aquí enviaremos el ID de la categoría
        content: req.body.content,
        featuredVideoUrl: req.body.featuredVideoUrl,
        timestamp: req.body.timestamp
    });

    try {
        const newPost = await post.save();
        res.status(201).json(newPost);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET: Obtener un solo post por su ID
router.get('/:id', async (req, res) => {
    try {
        // Buscamos el post por el ID que viene en la URL y traemos también su categoría
        const post = await Post.findById(req.params.id).populate('category', 'name slug');
        
        if (!post) {
            return res.status(404).json({ message: 'Post no encontrado en los registros.' });
        }
        
        res.json(post);
    } catch (error) {
        // Si el ID tiene un formato inválido, Mongoose arroja un error
        res.status(500).json({ message: 'Error en la matriz de datos', error: error.message });
    }
});

module.exports = router;