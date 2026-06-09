// routes/messages.js
const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// POST: Recibir un nuevo mensaje desde el formulario
router.post('/', async (req, res) => {
    const msg = new Message({
        name: req.body.name,
        email: req.body.email,
        message: req.body.message
    });

    try {
        const savedMsg = await msg.save();
        res.status(201).json({ message: 'Transmisión exitosa', data: savedMsg });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;