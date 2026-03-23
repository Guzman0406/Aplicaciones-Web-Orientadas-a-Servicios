const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

app.use(cors());

// En la tarde yo y dios sabiamos como funcionaba todo el código
// siendo las 3 de la madrugada ya solo dios sabe como funciona

// Ruta dinamica para la API
app.get('/api/:category', async (req, res) => {
    const category = req.params.category;
    const url = process.env.API_BASE_URL;

    try {
        const response = await fetch(`${url}/${category}`);
        if (response.ok) {
            const data = await response.json();
            res.json(data);
        } else {
            res.status(404).json({ message: 'No se encontraron resultados' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los datos' });
    }
})

// configuraciones de la creación
app.set('port', 3000)

app.listen(app.get('port'), () => {
    console.log(`Aplicación corriendo en el puerto ${app.get('port')}`);
});
