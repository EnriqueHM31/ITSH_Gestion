import { Router } from "express";
import connection from "../database/db.js";

const LoginRouter = Router();

/* =========================
   LOGIN
========================= */
LoginRouter.post("/login", async (req, res) => {
    const { correo, password } = req.body;

    try {
        if (!correo || !password) {
            return res.status(400).json({
                message: "Correo y contraseña son requeridos"
            });
        }

        const [rows] = await connection.promise().query(
            `SELECT 
                u.id_usuario,
                u.nombre,
                u.correo,
                u.contrasena,
                r.nombre_rol AS rol
             FROM usuarios u
             INNER JOIN roles r ON u.id_rol = r.id_rol
             WHERE u.correo = ?`,
            [correo]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            });
        }

        const user = rows[0];

        // ⚠️ EN PRODUCCIÓN DEBERÍA SER bcrypt.compare
        if (user.contrasena !== password) {
            return res.status(400).json({
                message: "Credenciales inválidas"
            });
        }

        return res.status(200).json({
            message: "Login exitoso",
            user: {
                id_usuario: user.id_usuario,
                nombre: user.nombre,
                correo: user.correo,
                rol: user.rol
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: error.message || "Error del servidor"
        });
    }
});

/* =========================
   REGISTER
========================= */
LoginRouter.post("/register", async (req, res) => {
    const { nombre, correo, password, id_rol } = req.body;

    try {
        if (!nombre || !correo || !password || !id_rol) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        const [existing] = await connection.promise().query(
            "SELECT * FROM usuarios WHERE correo = ?",
            [correo]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                message: "El correo ya está registrado"
            });
        }

        await connection.promise().query(
            `INSERT INTO usuarios 
            (nombre, correo, usuario, contrasena, id_rol)
            VALUES (?, ?, ?, ?, ?)`,
            [
                nombre,
                correo,
                correo.split("@")[0],
                password,
                id_rol
            ]
        );

        return res.status(201).json({
            message: "Registro exitoso"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: error.message || "Error del servidor"
        });
    }
});

/* =========================
   LOGOUT (SIMBÓLICO)
========================= */
LoginRouter.post("/logout", (req, res) => {
    return res.status(200).json({
        message: "Sesión cerrada correctamente"
    });
});

export default LoginRouter;