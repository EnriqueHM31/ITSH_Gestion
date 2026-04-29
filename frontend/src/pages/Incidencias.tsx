import { motion } from 'framer-motion';
import {
    FaExclamationTriangle,
    FaUserTimes,
    FaTools,
    FaClipboardList,
    FaPlus,
} from 'react-icons/fa';

export default function Incidencias() {
    const incidencias = [
        {
            tipo: 'Docente ausente',
            descripcion: 'El docente no asistió a la clase programada.',
            aula: 'Salón A-101',
            estado: 'Pendiente',
            color: 'text-red-400',
        },
        {
            tipo: 'Falla de proyector',
            descripcion: 'El proyector no enciende correctamente.',
            aula: 'Laboratorio B-202',
            estado: 'En proceso',
            color: 'text-yellow-400',
        },
        {
            tipo: 'Problema eléctrico',
            descripcion: 'No hay energía en el centro de cómputo.',
            aula: 'Centro de Cómputo C-303',
            estado: 'Resuelto',
            color: 'text-green-400',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-blue-900 text-white p-8">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Gestión de Incidencias</h1>
                    <p className="text-gray-300 mt-2">
                        Reporta y monitorea problemas académicos y operativos.
                    </p>
                </div>

                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-semibold transition shadow-lg">
                    <FaPlus />
                    Nueva Incidencia
                </button>
            </div>

            {/* Cards resumen */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaClipboardList className="text-blue-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">Total Reportes</h3>
                    <p className="text-3xl font-bold mt-2">18</p>
                </div>

                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaUserTimes className="text-red-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">Docentes Ausentes</h3>
                    <p className="text-3xl font-bold mt-2">5</p>
                </div>

                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaTools className="text-yellow-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">Fallas Técnicas</h3>
                    <p className="text-3xl font-bold mt-2">7</p>
                </div>
            </div>

            {/* Lista de incidencias */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {incidencias.map((incidencia, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg shadow-xl"
                    >
                        <FaExclamationTriangle className="text-blue-400 text-3xl mb-4" />

                        <h2 className="text-xl font-bold">{incidencia.tipo}</h2>
                        <p className="text-gray-300 mt-2">{incidencia.descripcion}</p>
                        <p className="text-gray-400 mt-2">{incidencia.aula}</p>

                        <p className={`mt-4 font-semibold ${incidencia.color}`}>
                            {incidencia.estado}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
