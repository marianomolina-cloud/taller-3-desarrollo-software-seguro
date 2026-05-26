const { Router } = require('express');
const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const { validarJWT } = require('../middlewares/validarJWT');
const { validarRolAdmin } = require('../middlewares/validarRolAdmin');

const router = Router();

// Listar usuarios (Solo admin)
router.get('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const usuarios = await Usuario.find().select('-password');
        res.json(usuarios);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error obteniendo usuarios' });
    }
});

// Crear usuario (Solo admin)
router.post('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const { email, password, rol } = req.body;

        const existeUsuario = await Usuario.findOne({ email });
        if (existeUsuario) {
            return res.status(400).json({ mensaje: 'El email ya está registrado' });
        }

        const usuario = new Usuario(req.body);

        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        usuario.password = bcrypt.hashSync(password, salt);
        
        usuario.fechaCreacion = new Date();
        usuario.fechaActualizacion = new Date();

        await usuario.save();

        const usuarioResponse = usuario.toObject();
        delete usuarioResponse.password; // No devolver la contraseña

        res.status(201).json(usuarioResponse);

    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error creando usuario' });
    }
});

// Actualizar usuario (Solo admin)
router.put('/:id', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        let usuario = await Usuario.findById(req.params.id);
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        usuario.nombre = req.body.nombre || usuario.nombre;
        usuario.estado = req.body.estado || usuario.estado;
        usuario.rol = req.body.rol || usuario.rol;
        usuario.fechaActualizacion = new Date();

        // Si envían contraseña, se encripta y actualiza
        if (req.body.password) {
            const salt = bcrypt.genSaltSync();
            usuario.password = bcrypt.hashSync(req.body.password, salt);
        }

        await usuario.save();
        res.json({ mensaje: 'Usuario actualizado', usuario });

    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error actualizando usuario' });
    }
});

module.exports = router;
