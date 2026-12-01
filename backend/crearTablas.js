
require("dotenv").config();
const mysql = require("mysql2/promise");

async function crearTablas() {
    let conexion;

    try {
        conexion = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: Number(process.env.DB_PORT)
        });

        await conexion.query(`
            CREATE TABLE IF NOT EXISTS usuarios (
                id_usuario INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                correo VARCHAR(150) NOT NULL UNIQUE,
                contrasena VARCHAR(255) NOT NULL,
                fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await conexion.query(`
            CREATE TABLE IF NOT EXISTS libros (
                id_libro INT AUTO_INCREMENT PRIMARY KEY,
                titulo VARCHAR(200) NOT NULL,
                autor VARCHAR(150) NOT NULL,
                genero VARCHAR(100),
                resumen TEXT,
                disponible BOOLEAN DEFAULT TRUE
            )
        `);

        await conexion.query(`
            CREATE TABLE IF NOT EXISTS reservas (
                id_reserva INT AUTO_INCREMENT PRIMARY KEY,
                id_usuario INT NOT NULL,
                id_libro INT NOT NULL,
                fecha_reserva TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                estado ENUM('pendiente', 'aprobada', 'cancelada') DEFAULT 'pendiente',

                FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
                FOREIGN KEY (id_libro) REFERENCES libros(id_libro)
            )
        `);

        await conexion.query(`
            CREATE TABLE IF NOT EXISTS historial_prestamos (
                id_prestamo INT AUTO_INCREMENT PRIMARY KEY,
                id_reserva INT NOT NULL,
                fecha_prestamo DATE NOT NULL,
                fecha_devolucion DATE,
                estado ENUM('prestado', 'devuelto') DEFAULT 'prestado',

                FOREIGN KEY (id_reserva) REFERENCES reservas(id_reserva)
            )
        `);

        console.log("Las cuatro tablas de BOOKVERSE se crearon correctamente.");

    } catch (error) {
        console.error("Error al crear las tablas:", error.message);

    } finally {
        if (conexion) {
            await conexion.end();
        }
    }
}

crearTablas();
