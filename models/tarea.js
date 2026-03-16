const { DataTypes } = require('sequelize');
const sequelize = require('../database'); 
const Tarea = sequelize.define('tarea', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT
    },
    completada: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
});

module.exports = Tarea;