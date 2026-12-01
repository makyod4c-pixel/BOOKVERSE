require("dotenv").config();
const mysql = require("mysql2/promise");

async function crearBaseDatos() {
    let conexion;

    try {
        conexion = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            port: Number(process.env.DB_PORT)
        });

        await conexion.query(
            `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``
        );

        console.log("Base de datos BOOKVERSE creada correctamente.");

    } catch (error) {
        console.error("Error al crear la base de datos:", error.message);

    } finally {
        if (conexion) {
            await conexion.end();
        }
    }
}

crearBaseDatos();