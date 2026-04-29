import { Router } from "express";
import connection from "../database/db.js";

const EspaciosRouter = Router();

/* GET ALL */
EspaciosRouter.get("/all", async (req, res) => {
    try {
        const [rows] = await connection.promise().query(`
            SELECT 
                e.id_espacio AS id,
                e.nombre_espacio AS name,
                t.nombre_tipo AS type,
                e.capacidad AS capacity,
                e.estado AS status,
                e.equipamiento AS equipment
            FROM espacios e
            JOIN tipo_espacio t ON e.id_tipo_espacio = t.id_tipo_espacio
        `);

        return res.status(200).json(rows);

    } catch (error) {
        console.error("Error all:", error);

        return res.status(500).json({
            message: error.message || "Error del servidor"
        });
    }
});


/* GET BY ID */
EspaciosRouter.get("/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const [rows] = await connection.promise().query(`
            SELECT 
                e.id_espacio AS id,
                e.nombre_espacio AS name,
                t.nombre_tipo AS type,
                e.capacidad AS capacity,
                e.estado AS status,
                e.equipamiento AS equipment
            FROM espacios e
            JOIN tipo_espacio t ON e.id_tipo_espacio = t.id_tipo_espacio
            WHERE e.id_espacio = ?
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Espacio no encontrado"
            });
        }

        return res.status(200).json(rows[0]);

    } catch (error) {
        console.error("Error by id:", error);

        return res.status(500).json({
            message: error.message || "Error del servidor"
        });
    }
});


/* CREATE */
EspaciosRouter.post("/", async (req, res) => {
    const {
        name,
        type,       // aquí vendría id_tipo_espacio
        capacity,
        status,
        equipment
    } = req.body;

    try {
        if (!name || !type || !capacity || !status || !equipment) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        await connection.promise().query(
            `INSERT INTO espacios 
            (nombre_espacio, id_tipo_espacio, capacidad, estado, equipamiento)
            VALUES (?, ?, ?, ?, ?)`,
            [name, type, capacity, status, equipment]
        );

        return res.status(201).json({
            message: "Espacio creado correctamente"
        });

    } catch (error) {
        console.error("Error create:", error);

        return res.status(500).json({
            message: error.message || "Error del servidor"
        });
    }
});


/* UPDATE */
EspaciosRouter.put("/:id", async (req, res) => {
    const { id } = req.params;

    const {
        name,
        type,
        capacity,
        status,
        equipment
    } = req.body;

    try {
        const [rows] = await connection.promise().query(
            "SELECT * FROM espacios WHERE id_espacio = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Espacio no encontrado"
            });
        }

        await connection.promise().query(
            `UPDATE espacios 
            SET nombre_espacio = ?, id_tipo_espacio = ?, capacidad = ?, estado = ?, equipamiento = ?
            WHERE id_espacio = ?`,
            [name, type, capacity, status, equipment, id]
        );

        return res.status(200).json({
            message: "Espacio actualizado correctamente"
        });

    } catch (error) {
        console.error("Error update:", error);

        return res.status(500).json({
            message: error.message || "Error del servidor"
        });
    }
});


/* DELETE */
EspaciosRouter.delete("/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const [rows] = await connection.promise().query(
            "SELECT * FROM espacios WHERE id_espacio = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Espacio no encontrado"
            });
        }

        await connection.promise().query(
            "DELETE FROM espacios WHERE id_espacio = ?",
            [id]
        );

        return res.status(200).json({
            message: "Espacio eliminado correctamente"
        });

    } catch (error) {
        console.error("Error delete:", error);

        return res.status(500).json({
            message: error.message || "Error del servidor"
        });
    }
});

export default EspaciosRouter;