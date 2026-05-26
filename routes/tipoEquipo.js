const { Router } = require('express');
const TipoEquipo = require('../models/TipoEquipo');
const { validarJWT } = require('../middlewares/validarJWT');
const { validarRolAdmin } = require('../middlewares/validarRolAdmin');

const router = Router();

router.post('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const tipoEquipo = new TipoEquipo(req.body);
        tipoEquipo.fechaCreacion = new Date();
        tipoEquipo.fechaActualizacion = new Date();
        await tipoEquipo.save();
        res.status(201).json(tipoEquipo);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error creando tipo de equipo' });
    }
});

router.get('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const tipos = await TipoEquipo.find();
        res.json(tipos);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error listando tipos de equipo' });
    }
});

module.exports = router;
