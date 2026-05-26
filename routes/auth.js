const { Router } = require('express');
const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const router = Router();

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validar si existe el usuario
        const usuario = await Usuario.findOne({ email });
        if (!usuario) {
            return res.status(400).json({ mensaje: 'Usuario no encontrado' });
        }

        // Validar si el usuario está activo
        if (usuario.estado !== 'Activo') {
            return res.status(401).json({ mensaje: 'Usuario inactivo' });
        }

        // Validar contraseña
        const esPasswordValida = bcrypt.compareSync(password, usuario.password);
        if (!esPasswordValida) {
            return res.status(400).json({ mensaje: 'Contraseña incorrecta' });
        }

        // Generar JWT
        const payload = {
            id: usuario._id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });

        res.json({
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            },
            access_token: token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error interno del servidor' });
    }
});

module.exports = router;
