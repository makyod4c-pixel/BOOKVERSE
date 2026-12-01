const pool = require("./database");

async function probarConexion() {
    try {
        const conexion = await pool.getConnection();

        console.log("BOOKVERSE conectado correctamente a MySQL.");

        conexion.release();

    } catch (error) {
        console.error("Error de conexión:", error.message);

    } finally {
        await pool.end();
    }
}

probarConexion();