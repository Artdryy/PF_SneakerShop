require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const swaggerUI = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

const sneakerRoutes = require('../routes/sneakers');
const authRoutes = require('../routes/auth');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware Global
app.use(express.json());

// Configuración de CORS
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

const swaggerSpec = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API Tienda Sneakers",
            version: "1.0.0"
        },
        servers: [
            { url: "http://localhost:4000" }
        ]
    },
    apis: [`${__dirname}/routes/*.js`]
};

// Ruta de documentación
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerJsDoc(swaggerSpec)));

// Logging de peticiones
app.use((req, res, next) => {
    console.log(` ${req.method} ${req.path}`);
    next();
});

// Montaje de Rutas
app.use('/api/sneakers', sneakerRoutes);
app.use('/api/auth', authRoutes);

// Conexión a Base de Datos
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Conexión exitosa a MongoDB');
        app.listen(PORT, () => {
            console.log(`Servidor Backend escuchando en el puerto ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Error crítico conectando a la base de datos:', err);
    });
