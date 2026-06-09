// routes/courses.js
const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const verifyToken = require('../middleware/authMiddleware'); // <-- 1. Importar

// GET: Obtener todos los cursos (Vista Maestra)
router.get('/', async (req, res) => {
    try {
        const courses = await Course.find().sort({ createdAt: -1 });
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET: Obtener un único curso por ID (Vista Detalle)
router.get('/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Módulo académico no indexado.' });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ message: 'Error en la línea de datos del ID', error: error.message });
    }
});

// POST: Registrar un nuevo curso (PROTEGIDO)
router.post('/', verifyToken, async (req, res) => {
    const course = new Course({
        title: req.body.title,
        description: req.body.description,
        duration: req.body.duration,
        syllabus: req.body.syllabus,
        status: req.body.status
    });

    try {
        const newCourse = await course.save();
        res.status(201).json(newCourse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;