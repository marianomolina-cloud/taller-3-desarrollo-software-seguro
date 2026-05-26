const jwt = require('jsonwebtoken');

const validarJWT = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ mensaje: 'Error: No hay token en la petición' });
    }

    try {
        // Bearer token (si viene con el formato "Bearer <token>")
        const tokenLimpio = token.replace('Bearer ', '');
        
        const payload = jwt.verify(tokenLimpio, process.env.JWT_SECRET);
        
        req.usuario = payload; // Guardamos el payload en la request para usarlo en controladores

        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ mensaje: 'Error: Token no válido' });
    }
};

module.exports = {
    validarJWT
};
