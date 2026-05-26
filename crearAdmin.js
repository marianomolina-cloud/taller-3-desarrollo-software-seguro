const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Usuario = require('./models/Usuario');

const crearAdministrador = async () => {
    try {
        // Conectar a la base de datos
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Conectado a la BD...');

        // Datos del administrador base
        const emailAdmin = 'admin@taller.com';
        const passwordPlana = '123456';

        // Verificar si ya existe
        const existe = await Usuario.findOne({ email: emailAdmin });
        if (existe) {
            console.log('El usuario administrador ya existe. Puedes hacer login con:', emailAdmin);
            process.exit(0);
        }

        // Encriptar clave
        const salt = bcrypt.genSaltSync();
        const passwordEncriptada = bcrypt.hashSync(passwordPlana, salt);

        // Crear el usuario
        const admin = new Usuario({
            nombre: 'Administrador Principal',
            email: emailAdmin,
            estado: 'Activo',
            password: passwordEncriptada,
            rol: 'administrador',
            fechaCreacion: new Date(),
            fechaActualizacion: new Date()
        });

        await admin.save();
        console.log('====================================');
        console.log('✅ Administrador creado con éxito!');
        console.log('Email: admin@taller.com');
        console.log('Password: 123456');
        console.log('Rol: administrador');
        console.log('====================================');

        process.exit(0);
    } catch (error) {
        console.error('Error creando el administrador:', error);
        process.exit(1);
    }
};

crearAdministrador();
