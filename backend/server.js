
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Configuración del frontend
app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

// Permitir recibir JSON
app.use(express.json());

// Ruta de prueba
app.get("/api/estado", (req, res) => {
    res.status(200).json({
        mensaje: "BOOKVERSE: servidor funcionando correctamente",
        estado: "Activo"
    });
});

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        error: "Ruta no encontrada"
    });
});

// Manejo de errores
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        error: "Error interno del servidor"
    });
});

// Encender servidor
app.listen(PORT, () => {
    console.log(`BOOKVERSE funcionando en http://localhost:${PORT}`);
});
