import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Espacios from "./Espacios";
import Horarios from "./Horarios";
import Incidencias from "./Incidencias";
import Mantenimiento from "./Mantenimiento";

export default function Dashboard() {
    const [activeSection, setActiveSection] = useState("espacios");
    const navigate = useNavigate();

    const menuItems = [
        "espacios",
        "horarios",
        "incidencias",
        "mantenimiento",
    ];

    const handleLogout = () => {
        navigate("/login", { replace: true });
    };

    const renderContent = () => {
        switch (activeSection) {
            case "espacios":
                return <Espacios />;
            case "horarios":
                return <Horarios />;
            case "incidencias":
                return <Incidencias />;
            case "mantenimiento":
                return <Mantenimiento />;

        }
    };

    return (
        <div className="h-screen flex bg-black text-white overflow-hidden">
            {/* SIDEBAR FIJO */}
            <aside className="w-64 p-6 bg-black/40 border-r border-blue-500/20 flex flex-col">
                <h1 className="text-blue-400 text-2xl font-bold mb-6">
                    AcadSpace
                </h1>

                <nav className="space-y-2 flex-1">
                    {menuItems.map((item) => {
                        const isActive = activeSection === item;

                        return (
                            <button
                                key={item}
                                onClick={() => setActiveSection(item)}
                                className={`w-full text-left p-2 rounded capitalize transition-all ${isActive
                                    ? "bg-blue-600 text-white"
                                    : "hover:bg-blue-600/40 text-gray-300"
                                    }`}
                            >
                                {item}
                            </button>
                        );
                    })}
                </nav>

                <button
                    onClick={handleLogout}
                    className="text-red-400 hover:text-red-300 mt-4"
                >
                    Cerrar sesión
                </button>
            </aside>

            {/* CONTENIDO CON SCROLL */}
            <main className="flex-1 p-6 overflow-y-auto h-screen">
                {renderContent()}
            </main>
        </div>
    );
}