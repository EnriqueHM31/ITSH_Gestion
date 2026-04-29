import { motion } from "framer-motion";
import { FaEnvelope, FaLock } from "react-icons/fa";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-black via-slate-900 to-blue-900 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-black/40 backdrop-blur-lg border border-blue-500/30 rounded-2xl shadow-2xl p-8"
      >
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white">
            Login Institucional
          </h1>
          <p className="text-gray-300 mt-2">
            Accede con tu correo universitario
          </p>
        </div>

        <form className="space-y-5">
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-4 text-blue-400" />
            <input
              type="email"
              placeholder="correo@universidad.edu"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 text-white border border-gray-700 focus:border-blue-500 focus:outline-none"
              defaultValue=""
              readOnly
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-4 text-blue-400" />
            <input
              type="password"
              placeholder="Contraseña"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 text-white border border-gray-700 focus:border-blue-500 focus:outline-none"
              defaultValue=""
              readOnly
            />
          </div>

          <button
            type="button"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-semibold"
          >
            Entrar
          </button>
        </form>
      </motion.div>
    </div>
  );
}