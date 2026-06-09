// middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'super_secreto_retro_terminal_123';

const verifyToken = (req, res, next) => {
    // Leer el token desde los headers de la petición
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ message: 'ACCESO DENEGADO. No se detectó token de seguridad.' });
    }

    try {
        // Remover la palabra "Bearer " si viene incluida
        const tokenLimpio = token.replace('Bearer ', '');
        
        // Verificar si el token es válido
        const verified = jwt.verify(tokenLimpio, JWT_SECRET);
        
        // Si es válido, guardamos los datos del usuario en req.user y continuamos
        req.user = verified;
        next(); 
    } catch (error) {
        res.status(400).json({ message: 'TOKEN INVÁLIDO O EXPIRADO. Conexión rechazada.' });
    }
};

module.exports = verifyToken;