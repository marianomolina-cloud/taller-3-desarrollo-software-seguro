const { Router } = require('express');
const Marca = require('../models/Marca');
const { validarJWT } = require('../middlewares/validarJWT');
const { validarRolAdmin } = require('../middlewares/validarRolAdmin');

const router = Router();

router.post('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const marca = new Marca(req.body);
        marca.fechaCreacion = new Date();
        marca.fechaActualizacion = new Date();
        await marca.save();
        res.status(201).json(marca);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error creando marca' });
    }
});

router.get('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const marcas = await Marca.find();
        res.json(marcas);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error listando marcas' });
    }
});

module.exports = router;
