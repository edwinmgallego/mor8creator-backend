// routes/projects.js
const verifyToken = require('../middleware/authMiddleware');
const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET: Obtener todos los proyectos
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Crear un nuevo proyecto
router.post('/', verifyToken, async (req, res) => {
    const project = new Project({
        name: req.body.name,
        description: req.body.description,
        technologies: req.body.technologies,
        repoUrl: req.body.repoUrl,
        status: req.body.status
    });

    try {
        const newProject = await project.save();
        res.status(201).json(newProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
// GET: Obtener un solo proyecto por su ID
router.get('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        
        if (!project) {
            return res.status(404).json({ message: 'Proyecto no encontrado en los registros.' });
        }
        
        res.json(project);
    } catch (error) {
        res.status(500).json({ message: 'Error en la matriz de datos', error: error.message });
    }
});

module.exports = router;