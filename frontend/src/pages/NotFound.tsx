import { motion } from "framer-motion";
import { FaExclamationTriangle, FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-black via-slate-900 to-blue-900 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg bg-black/40 backdrop-blur-lg border border-blue-500/30 rounded-3xl shadow-2xl p-10 text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex justify-center mb-6"
        >
          <FaExclamationTriangle className="text-blue-500 text-6xl" />
        </motion.div>

        <h1 className="text-7xl font-extrabold text-white mb-2">404</h1>
        <h2 className="text-2xl font-semibold text-blue-400 mb-4">
          Página no encontrada
        </h2>

        <p className="text-gray-300 mb-8">
          Lo sentimos, la página que intentas visitar no existe o fue movida.
        </p>

        <Link
          to="/login"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg"
        >
          <FaHome />
          Volver al inicio
        </Link>
      </motion.div>
    </div>
  );
}
