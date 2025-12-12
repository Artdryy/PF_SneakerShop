const express = require('express');
const router = express.Router();
const Sneaker = require('../models/Sneaker'); // Asegúrate de que la ruta al modelo sea correcta

/**
 * @swagger
 * components:
 * schemas:
 * Sneaker:
 * type: object
 * required:
 * - name
 * - brand
 * - sku
 * - basePrice
 * properties:
 * name:
 * type: string
 * description: Nombre del modelo
 * brand:
 * type: string
 * description: Marca del sneaker
 * sku:
 * type: string
 * description: Identificador único
 * basePrice:
 * type: number
 * description: Precio base del producto
 * sizes:
 * type: array
 * items:
 * type: object
 * properties:
 * size:
 * type: number
 * stock:
 * type: number
 * example:
 * name: "Air Jordan 1 High OG"
 * brand: "Nike"
 * sku: "DZ5485-612"
 * basePrice: 180
 * sizes: [{ "size": 10, "stock": 5 }, { "size": 11, "stock": 2 }]
 */

/**
 * @swagger
 * /api/sneakers:
 * get:
 * summary: Obtiene todos los sneakers del catálogo
 * tags: [Sneakers]
 * responses:
 * 200:
 * description: Lista de sneakers
 * content:
 * application/json:
 * schema:
 * type: array
 * items:
 * $ref: '#/components/schemas/Sneaker'
 */
router.get('/', async (req, res) => {
    try {
        const sneakers = await Sneaker.find({ isActive: true }).sort({ releaseDate: -1 });
        res.json(sneakers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /api/sneakers/{id}:
 * get:
 * summary: Obtiene un sneaker por su ID
 * tags: [Sneakers]
 * parameters:
 * - in: path
 * name: id
 * schema:
 * type: string
 * required: true
 * description: ID de MongoDB del sneaker
 * responses:
 * 200:
 * description: Detalle del sneaker
 * 404:
 * description: Sneaker no encontrado
 */
router.get('/:id', async (req, res) => {
    try {
        const sneaker = await Sneaker.findById(req.params.id);
        if (!sneaker) return res.status(404).json({ message: 'Sneaker no encontrado' });
        res.json(sneaker);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @swagger
 * /api/sneakers:
 * post:
 * summary: Crea un nuevo sneaker en el inventario
 * tags: [Sneakers]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Sneaker'
 * responses:
 * 201:
 * description: Sneaker creado exitosamente
 * 400:
 * description: Error de validación (ej. SKU duplicado)
 */
router.post('/', async (req, res) => {
    const sneaker = new Sneaker(req.body);
    try {
        const newSneaker = await sneaker.save();
        res.status(201).json(newSneaker);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /api/sneakers/{id}:
 * put:
 * summary: Actualiza un sneaker existente (ej. modificar stock)
 * tags: [Sneakers]
 * parameters:
 * - in: path
 * name: id
 * schema:
 * type: string
 * required: true
 * description: ID del sneaker
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Sneaker'
 * responses:
 * 200:
 * description: Sneaker actualizado
 * 404:
 * description: Sneaker no encontrado
 */
router.put('/:id', async (req, res) => {
    try {
        const updatedSneaker = await Sneaker.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedSneaker) return res.status(404).json({ message: 'Sneaker no encontrado' });
        res.json(updatedSneaker);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /api/sneakers/{id}:
 * delete:
 * summary: Elimina (lógicamente) un sneaker
 * description: No borra el registro, solo pone isActive en false para mantener histórico.
 * tags: [Sneakers]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * responses:
 * 200:
 * description: Sneaker desactivado
 */
router.delete('/:id', async (req, res) => {
    try {
        // Borrado lógico (Soft Delete)
        const sneaker = await Sneaker.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
        if (!sneaker) return res.status(404).json({ message: 'Sneaker no encontrado' });
        res.json({ message: 'Sneaker eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;