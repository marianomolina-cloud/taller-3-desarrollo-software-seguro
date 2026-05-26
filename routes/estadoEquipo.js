const { Router } = require('express');
const EstadoEquipo = require('../models/EstadoEquipo');
const { validarJWT } = require('../middlewares/validarJWT');
const { validarRolAdmin } = require('../middlewares/validarRolAdmin');

const router = Router();

router.post('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const estadoEquipo = new EstadoEquipo(req.body);
        estadoEquipo.fechaCreacion = new Date();
        estadoEquipo.fechaActualizacion = new Date();
        await estadoEquipo.save();
        res.status(201).json(estadoEquipo);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error creando estado de equipo' });
    }
});

router.get('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const estados = await EstadoEquipo.find();
        res.json(estados);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error listando estados de equipo' });
    }
});

module.exports = router;
