import { motion } from 'framer-motion';
import {
    FaTools,
    FaCheckCircle,
    FaClock,
    FaExclamationTriangle,
    FaPlus,
    FaWrench,
} from 'react-icons/fa';

export default function Mantenimiento() {
    const mantenimientos = [
        {
            espacio: 'Laboratorio A-201',
            problema: 'Falla en computadoras',
            fecha: '28/04/2026',
            estado: 'Pendiente',
            color: 'text-red-400',
        },
        {
            espacio: 'Salón B-104',
            problema: 'Proyector dañado',
            fecha: '27/04/2026',
            estado: 'En proceso',
            color: 'text-yellow-400',
        },
        {
            espacio: 'Centro de Cómputo C-303',
            problema: 'Revisión eléctrica completada',
            fecha: '26/04/2026',
            estado: 'Finalizado',
            color: 'text-green-400',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-blue-900 text-white p-8">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Mantenimiento</h1>
                    <p className="text-gray-300 mt-2">
                        Gestiona fallas técnicas y seguimiento de reparaciones.
                    </p>
                </div>

                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-semibold transition shadow-lg">
                    <FaPlus />
                    Nuevo Reporte
                </button>
            </div>

            {/* Cards resumen */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaTools className="text-blue-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">Total Reportes</h3>
                    <p className="text-3xl font-bold mt-2">12</p>
                </div>

                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaClock className="text-yellow-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">En Proceso</h3>
                    <p className="text-3xl font-bold mt-2">4</p>
                </div>

                <div className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg">
                    <FaCheckCircle className="text-green-400 text-3xl mb-3" />
                    <h3 className="text-gray-300">Finalizados</h3>
                    <p className="text-3xl font-bold mt-2">8</p>
                </div>
            </div>

            {/* Lista de mantenimientos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mantenimientos.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg shadow-xl"
                    >
                        <FaWrench className="text-blue-400 text-3xl mb-4" />

                        <h2 className="text-xl font-bold">{item.espacio}</h2>
                        <p className="text-gray-300 mt-2">{item.problema}</p>
                        <p className="text-gray-400 mt-2">Fecha: {item.fecha}</p>

                        <div className="flex items-center gap-2 mt-4">
                            <FaExclamationTriangle className={`${item.color}`} />
                            <p className={`font-semibold ${item.color}`}>
                                {item.estado}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
