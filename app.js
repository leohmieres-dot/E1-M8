const express = require('express');
const sequelize = require('./database');
const Tarea = require('./models/tarea');

const app = express();

// Middleware 
app.use(express.json());

// Obtener  Tareas
app.get('/tareas', async (req, res) => {
    try {
        const tareas = await Tarea.findAll();
        res.json(tareas);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener las tareas' });
    }
});

// Obtener Tarea por ID
app.get('/tareas/:id', async (req, res) => {
    try {
        const tarea = await Tarea.findByPk(req.params.id);
        if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
        res.json(tarea);
    } catch (error) {
        res.status(500).json({ error: 'Error al buscar la tarea' });
    }
});

//  Crear Nueva Tarea
app.post('/tareas', async (req, res) => {
    try {
        const nuevaTarea = await Tarea.create(req.body);
        res.status(201).json(nuevaTarea);
    } catch (error) {
        res.status(400).json({ error: 'Error al crear la tarea' });
    }
});

// Actualizar Tarea
app.put('/tareas/:id', async (req, res) => {
    try {
        const [actualizado] = await Tarea.update(req.body, {
            where: { id: req.params.id }
        });
        if (actualizado === 0) return res.status(404).json({ error: 'Tarea no encontrada' });
        
        const tareaActualizada = await Tarea.findByPk(req.params.id);
        res.json(tareaActualizada);
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar' });
    }
});

// Eliminar Tarea
app.delete('/tareas/:id', async (req, res) => {
    try {
        const borrado = await Tarea.destroy({
            where: { id: req.params.id }
        });
        if (borrado === 0) return res.status(404).json({ error: 'Tarea no encontrada' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar' });
    }
});

// Arrancar
sequelize.sync({ force: false })
    .then(() => {
        console.log('--- Base de Datos Conectada ---');
        const PORT = 3000;
        app.listen(PORT, () => {
            console.log(`Servidor escuchando en http://localhost:${PORT}`);
        });
    })
    .catch(err => console.log('Error al conectar DB:', err));