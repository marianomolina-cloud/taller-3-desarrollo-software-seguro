const express = require('express');
const { getConnection } = require('./database/db');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parsea JSON

// Conexión a Base de Datos
getConnection();

// Rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/usuarios', require('./routes/usuario'));
app.use('/api/estados-equipos', require('./routes/estadoEquipo'));
app.use('/api/marcas', require('./routes/marca'));
app.use('/api/tipos-equipos', require('./routes/tipoEquipo'));
app.use('/api/inventarios', require('./routes/inventario'));

const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});
