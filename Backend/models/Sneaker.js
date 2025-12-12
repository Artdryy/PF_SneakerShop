/**
 * Modelo de Datos para Sneakers
 * Archivo: models/Sneaker.js
 * Basado en [cite: 47-57]
 */
const mongoose = require('mongoose');
const { Schema } = mongoose;

const sizeSchema = new Schema({
    size: {
        type: Number,
        required: [true, 'La talla es un campo obligatorio'],
        enum: {
            values: [3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13, 14, 15],
            message: '{VALUE} no es una talla válida permitida en este sistema.'
        }
    },
    stock: {
        type: Number,
        required: [true, 'El stock es obligatorio'],
        min: [0, 'El stock no puede ser negativo'],
        default: 0,
        validate: {
            validator: Number.isInteger,
            message: 'El stock debe ser un número entero.'
        }
    },
    priceModifier: {
        type: Number,
        default: 0,
        description: 'Ajuste de precio para tallas raras'
    }
}, { _id: false });

const sneakerSchema = new Schema({
    name: {
        type: String,
        required: [true, 'El nombre del modelo es obligatorio'],
        trim: true,
        maxLength: [150, 'El nombre no puede exceder 150 caracteres'],
        index: true
    },
    brand: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    sku: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    basePrice: {
        type: Number,
        required: true,
        min: [0, 'El precio base no puede ser negativo']
    },
    description: {
        type: String,
        trim: true,
        default: 'Descripción no disponible'
    },
    releaseDate: {
        type: Date,
        default: Date.now,
        index: -1
    },
    sizes: {
        type: [sizeSchema],
        validate: {
            validator: function (v) { return Array.isArray(v) && v.length > 0; },
            message: 'Un producto debe tener al menos una configuración de talla.'
        }
    },
    images: {
        type: [String],
        validate: {
            validator: function (v) { return v.length <= 6; },
            message: 'Máximo 6 imágenes permitidas.'
        }
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    }
}, {
    timestamps: true,
    collection: 'sneakers',
    optimisticConcurrency: true
});

module.exports = mongoose.model('Sneaker', sneakerSchema);