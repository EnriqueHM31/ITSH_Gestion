import { motion } from 'framer-motion';
import {
    FaCalendarAlt,
    FaClock,
    FaBook,
    FaPlus,
    FaChalkboardTeacher,
} from 'react-icons/fa';

export default function Horarios() {
    const schedules = [
        {
            materia: 'Programación Web',
            docente: 'Ing. Carlos Pérez',
            aula: 'Laboratorio A-201',
            horario: '08:00 - 10:00',
            dia: 'Lunes',
        },
        {
            materia: 'Base de Datos',
            docente: 'Mtra. Laura Gómez',
            aula: 'Salón B-104',
            horario: '10:00 - 12:00',
            dia: 'Martes',
        },
        {
            materia: 'Redes',
            docente: 'Ing. José Ramírez',
            aula: 'Centro de Cómputo',
            horario: '12:00 - 14:00',
            dia: 'Miércoles',
        },
    ];

    return (
        <div className="min-h-screen bg-linear-to-br from-black via-slate-900 to-blue-900 text-white p-8">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Gestión de Horarios</h1>
                    <p className="text-gray-300 mt-2">
                        Administra y consulta los horarios académicos.
                    </p>
                </div>

                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-semibold transition shadow-lg">
                    <FaPlus />
                    Nuevo Horario
                </button>
            </div>

            {/* Cards resumen */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaCalendarAlt className="text-blue-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">Horarios Registrados</h3>
                    <p className="text-3xl font-bold mt-2">35</p>
                </div>

                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaClock className="text-green-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">Clases Activas Hoy</h3>
                    <p className="text-3xl font-bold mt-2">12</p>
                </div>

                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaBook className="text-yellow-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">Materias Programadas</h3>
                    <p className="text-3xl font-bold mt-2">20</p>
                </div>
            </div>

            {/* Tabla horarios */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg shadow-xl"
            >
                <h2 className="text-2xl font-bold text-blue-400 mb-6">
                    Horarios Asignados
                </h2>

                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-700 text-gray-300">
                            <th className="pb-3">Materia</th>
                            <th className="pb-3">Docente</th>
                            <th className="pb-3">Aula</th>
                            <th className="pb-3">Horario</th>
                            <th className="pb-3">Día</th>
                        </tr>
                    </thead>

                    <tbody>
                        {schedules.map((schedule, index) => (
                            <tr key={index} className="border-b border-gray-800">
                                <td className="py-4">{schedule.materia}</td>
                                <td className="py-4 flex items-center gap-2">
                                    <FaChalkboardTeacher className="text-blue-400" />
                                    {schedule.docente}
                                </td>
                                <td className="py-4">{schedule.aula}</td>
                                <td className="py-4">{schedule.horario}</td>
                                <td className="py-4">{schedule.dia}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
        </div>
    );
}
