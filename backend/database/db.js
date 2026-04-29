import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const connection = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

connection.getConnection((err, connection) => {
    if (err) {
        console.error("Error conectando a MySQL:", err.message);
        return;
    }

    console.log("Conectado correctamente a MySQL");
    connection.release();
});

export default connection;