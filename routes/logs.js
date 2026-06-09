// routes/logs.js
const express = require('express');
const router = express.Router();
const Log = require('../models/log');

// @route   GET /api/logs
// @desc    Obtener todos los logs del sistema
router.get('/', async (req, res) => {
    try {
        // Ordenamos por fecha de creación descendente (más nuevos primero)
        const logs = await Log.find().sort({ createdAt: -1 });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los logs del servidor' });
    }
});

// @route   POST /api/logs
// @desc    Crear un nuevo log
router.post('/', async (req, res) => {
    try {
        const newLog = new Log(req.body);
        const savedLog = await newLog.save();
        res.status(201).json(savedLog);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;