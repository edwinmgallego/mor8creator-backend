// routes/tutorials.js
const express = require('express');
const router = express.Router();
const Tutorial = require('../models/Tutorial');
const verifyToken = require('../middleware/authMiddleware'); // <-- 1. Importar

// GET: Obtener todos los tutoriales (Vista Maestra)
router.get('/', async (req, res) => {
    try {
        const tutorials = await Tutorial.find().sort({ createdAt: -1 });
        res.json(tutorials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET: Obtener un solo tutorial por ID (Vista Detalle)
router.get('/:id', async (req, res) => {
    try {
        const tutorial = await Tutorial.findById(req.params.id);
        if (!tutorial) {
            return res.status(404).json({ message: 'Tutorial no encontrado.' });
        }
        res.json(tutorial);
    } catch (error) {
        res.status(500).json({ message: 'Error en la lectura del ID', error: error.message });
    }
});

// POST: Crear un nuevo tutorial (PROTEGIDO)
router.post('/', verifyToken, async (req, res) => {
    const tutorial = new Tutorial({
        title: req.body.title,
        content: req.body.content,
        tags: req.body.tags,
        level: req.body.level
    });

    try {
        const newTutorial = await tutorial.save();
        res.status(201).json(newTutorial);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;