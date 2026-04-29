import { useState } from "react";
import { motion } from "framer-motion";
import {
    FaSchool,
    FaDesktop,
    FaChalkboardTeacher,
    FaTools,
    FaPlus,
    FaEdit,
    FaTrash
} from "react-icons/fa";

interface Space {
    id: number;
    name: string;
    type: string;
    capacity: number;
    status: string;
    equipment: string;
}

export default function Spaces() {
    const [spaces, setSpaces] = useState<Space[]>([
        {
            id: 1,
            name: "Salón A-101",
            type: "Salón",
            capacity: 40,
            status: "Disponible",
            equipment: "Proyector"
        },
        {
            id: 2,
            name: "Laboratorio B-202",
            type: "Laboratorio",
            capacity: 25,
            status: "Ocupado",
            equipment: "Microscopios"
        }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);

    const [formData, setFormData] = useState<Space>({
        id: 0,
        name: "",
        type: "",
        capacity: 0,
        status: "Disponible",
        equipment: ""
    });

    const handleOpenCreate = () => {
        setEditMode(false);

        setFormData({
            id: 0,
            name: "",
            type: "",
            capacity: 0,
            status: "Disponible",
            equipment: ""
        });

        setShowModal(true);
    };

    const handleOpenEdit = (space: Space) => {
        setEditMode(true);
        setFormData(space);
        setShowModal(true);
    };

    const handleSave = () => {
        if (
            !formData.name ||
            !formData.type ||
            !formData.capacity ||
            !formData.equipment
        ) {
            alert("Completa todos los campos");
            return;
        }

        if (editMode) {
            setSpaces(
                spaces.map((space) =>
                    space.id === formData.id ? formData : space
                )
            );
        } else {
            const newSpace = {
                ...formData,
                id: Date.now()
            };

            setSpaces([...spaces, newSpace]);
        }

        setShowModal(false);
    };

    const handleDelete = (id: number) => {
        const confirmDelete = window.confirm(
            "¿Seguro que deseas eliminar este espacio?"
        );

        if (confirmDelete) {
            setSpaces(spaces.filter((space) => space.id !== id));
        }
    };

    const getIcon = (type: string) => {
        if (type === "Laboratorio") return <FaChalkboardTeacher />;
        if (type === "Centro de cómputo") return <FaDesktop />;
        if (type === "Aula múltiple") return <FaTools />;
        return <FaSchool />;
    };

    const getStatusColor = (status: string) => {
        if (status === "Disponible") return "text-green-400";
        if (status === "Ocupado") return "text-red-400";
        return "text-yellow-400";
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-blue-900 text-white p-8">

            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Gestión de Espacios</h1>
                    <p className="text-gray-300">
                        Administra la infraestructura académica
                    </p>
                </div>

                <button
                    onClick={handleOpenCreate}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl"
                >
                    <FaPlus />
                    Nuevo Espacio
                </button>
            </div>

            {/* Lista */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {spaces.map((space) => (
                    <motion.div
                        key={space.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-black/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-lg"
                    >
                        <div className="text-blue-400 text-3xl mb-4">
                            {getIcon(space.type)}
                        </div>

                        <h2 className="text-xl font-bold">{space.name}</h2>

                        <p className="text-gray-300 mt-2">
                            Tipo: {space.type}
                        </p>

                        <p className="text-gray-300">
                            Capacidad: {space.capacity}
                        </p>

                        <p className="text-gray-300">
                            Equipamiento: {space.equipment}
                        </p>

                        <p className={`mt-3 font-semibold ${getStatusColor(space.status)}`}>
                            {space.status}
                        </p>

                        <div className="flex gap-3 mt-5">
                            <button
                                onClick={() => handleOpenEdit(space)}
                                className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg"
                            >
                                <FaEdit />
                                Editar
                            </button>

                            <button
                                onClick={() => handleDelete(space.id)}
                                className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-lg"
                            >
                                <FaTrash />
                                Eliminar
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-slate-900 w-full max-w-md p-6 rounded-2xl border border-blue-500/30">

                        <h2 className="text-2xl font-bold mb-6 text-blue-400">
                            {editMode ? "Editar Espacio" : "Nuevo Espacio"}
                        </h2>

                        <div className="space-y-4">

                            {/* Nombre */}
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">
                                    Nombre del espacio
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ej. Salón A-101"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            name: e.target.value
                                        })
                                    }
                                    className="w-full p-3 rounded-lg bg-black border border-gray-700"
                                />
                            </div>

                            {/* Tipo */}
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">
                                    Tipo de espacio
                                </label>

                                <select
                                    value={formData.type}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            type: e.target.value
                                        })
                                    }
                                    className="w-full p-3 rounded-lg bg-black border border-gray-700"
                                >
                                    <option value="">Seleccionar tipo</option>
                                    <option value="Salón">Salón</option>
                                    <option value="Laboratorio">Laboratorio</option>
                                    <option value="Centro de cómputo">Centro de cómputo</option>
                                    <option value="Aula múltiple">Aula múltiple</option>
                                </select>
                            </div>

                            {/* Capacidad */}
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">
                                    Capacidad
                                </label>

                                <input
                                    type="number"
                                    value={formData.capacity}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            capacity: Number(e.target.value)
                                        })
                                    }
                                    className="w-full p-3 rounded-lg bg-black border border-gray-700"
                                />
                            </div>

                            {/* Equipamiento */}
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">
                                    Equipamiento
                                </label>

                                <input
                                    type="text"
                                    placeholder="Ej. Proyector"
                                    value={formData.equipment}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            equipment: e.target.value
                                        })
                                    }
                                    className="w-full p-3 rounded-lg bg-black border border-gray-700"
                                />
                            </div>

                            {/* Estado */}
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">
                                    Estado
                                </label>

                                <select
                                    value={formData.status}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            status: e.target.value
                                        })
                                    }
                                    className="w-full p-3 rounded-lg bg-black border border-gray-700"
                                >
                                    <option value="Disponible">Disponible</option>
                                    <option value="Ocupado">Ocupado</option>
                                    <option value="Mantenimiento">Mantenimiento</option>
                                </select>
                            </div>
                        </div>

                        {/* Botones */}
                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 bg-gray-700 rounded-lg"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={handleSave}
                                className="px-4 py-2 bg-blue-600 rounded-lg"
                            >
                                {editMode ? "Actualizar" : "Guardar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}