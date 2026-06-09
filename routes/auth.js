// routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Clave secreta para firmar los tokens (En producción, esto va en un archivo .env)
const JWT_SECRET = 'super_secreto_retro_terminal_123';

// RUTA TEMPORAL: Crear el usuario Administrador (Usar solo 1 vez en Thunder Client)
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Encriptar la contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            password: hashedPassword
        });

        await newUser.save();
        res.status(201).json({ message: 'Usuario administrador creado exitosamente.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST: Iniciar sesión y obtener el JWT
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // 1. Verificar si el usuario existe
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: 'Credenciales inválidas.' });

        // 2. Verificar la contraseña encriptada
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Credenciales inválidas.' });

        // 3. Generar el Token JWT (Válido por 24 horas)
        const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });

        res.json({
            message: 'Acceso concedido al sistema central.',
            token: token,
            user: { username: user.username, role: user.role }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;