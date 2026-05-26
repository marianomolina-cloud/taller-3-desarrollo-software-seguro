const mongoose = require('mongoose');

const getConnection = async () => {
    try {
        const url = process.env.MONGO_URI;
        await mongoose.connect(url);
        console.log('Conexión a MongoDB exitosa');
    } catch (error) {
        console.error('Error conectando a MongoDB', error);
        process.exit(1);
    }
}

module.exports = {
    getConnection,
}
