const { Router } = require('express');
const Inventario = require('../models/Inventario');
const { validarJWT } = require('../middlewares/validarJWT');
const { validarRolAdmin } = require('../middlewares/validarRolAdmin');

const router = Router();

// Listar inventarios (Docentes y Administradores)
router.get('/', [validarJWT], async (req, res) => {
    try {
        const inventarios = await Inventario.find()
            .populate([
                { path: 'usuario', select: 'nombre email estado' },
                { path: 'marca', select: 'nombre estado' },
                { path: 'estadoEquipo', select: 'nombre estado' },
                { path: 'tipoEquipo', select: 'nombre estado' }
            ]);
        res.json(inventarios);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error listando inventarios' });
    }
});

// Crear inventario (Solo Administradores)
router.post('/', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        const { serial } = req.body;
        const inventarioExiste = await Inventario.findOne({ serial });
        if (inventarioExiste) {
            return res.status(400).json({ mensaje: 'El serial ya existe' });
        }

        const inventario = new Inventario(req.body);
        inventario.fechaCreacion = new Date();
        inventario.fechaActualizacion = new Date();

        await inventario.save();
        res.status(201).json(inventario);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error creando inventario' });
    }
});

// Actualizar inventario (Solo Administradores)
router.put('/:id', [validarJWT, validarRolAdmin], async (req, res) => {
    try {
        let inventario = await Inventario.findById(req.params.id);
        if (!inventario) {
            return res.status(404).json({ mensaje: 'Inventario no encontrado' });
        }

        const { serial } = req.body;
        const inventarioExiste = await Inventario.findOne({ serial, _id: { $ne: inventario._id } });
        if (inventarioExiste) {
            return res.status(400).json({ mensaje: 'El serial ya está asignado a otro inventario' });
        }

        inventario.serial = req.body.serial || inventario.serial;
        inventario.modelo = req.body.modelo || inventario.modelo;
        inventario.descripcion = req.body.descripcion || inventario.descripcion;
        inventario.color = req.body.color || inventario.color;
        inventario.foto = req.body.foto || inventario.foto;
        inventario.fechaCompra = req.body.fechaCompra || inventario.fechaCompra;
        inventario.precio = req.body.precio || inventario.precio;
        inventario.usuario = req.body.usuario || inventario.usuario;
        inventario.marca = req.body.marca || inventario.marca;
        inventario.estadoEquipo = req.body.estadoEquipo || inventario.estadoEquipo;
        inventario.tipoEquipo = req.body.tipoEquipo || inventario.tipoEquipo;
        inventario.fechaActualizacion = new Date();

        await inventario.save();
        res.json({ mensaje: 'Inventario actualizado', inventario });
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: 'Error actualizando inventario' });
    }
});

module.exports = router;
