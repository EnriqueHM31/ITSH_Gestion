import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth";
import { useSpacesStore } from "../store/espacios";

import Spaces from "./Espacios";
import Horarios from "./Horarios";
import Incidencias from "./Incidencias";
import Mantenimiento from "./Mantenimiento";

type Role = "administrador" | "academico" | "prefecto";

export default function Dashboard() {
    const [activeSection, setActiveSection] = useState("dashboard");

    const navigate = useNavigate();

    const { user, logout } = useAuthStore();
    const { getAllSpaces } = useSpacesStore();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
            navigate("/", { replace: true });
            return;
        }

        if (!user) {
            useAuthStore.setState({
                user: JSON.parse(storedUser),
                isAuthenticated: true,
            });
        }

        getAllSpaces();
    }, []);

    useEffect(() => {
        if (!user) return;

        const validRoles: Role[] = [
            "administrador",
            "academico",
            "prefecto",
        ];

        if (!validRoles.includes(user.rol as Role)) {
            navigate("/", { replace: true });
        }
    }, [user]);

    const handleLogout = async () => {
        await logout();
        localStorage.removeItem("user");
        navigate("/", { replace: true });
    };

    const menuByRole: Record<Role, string[]> = {
        administrador: [
            "dashboard",
            "espacios",
            "horarios",
            "incidencias",
            "mantenimiento",
        ],
        academico: [
            "dashboard",
            "espacios",
            "horarios",
            "incidencias",
        ],
        prefecto: [
            "dashboard",
            "horarios",
            "incidencias",
            "mantenimiento",
        ],
    };

    const renderContent = () => {
        switch (activeSection) {
            case "espacios":
                return <Spaces />;
            case "horarios":
                return <Horarios />;
            case "incidencias":
                return <Incidencias />;
            case "mantenimiento":
                return <Mantenimiento />;
            default:
                return <div>Dashboard</div>;
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black text-white">
                Cargando...
            </div>
        );
    }

    return (
        <div className="min-h-screen flex bg-black text-white">
            <aside className="w-64 p-6 bg-black/40 border-r border-blue-500/20">
                <h1 className="text-blue-400 text-2xl font-bold mb-6">
                    AcadSpace
                </h1>

                <nav className="space-y-3">
                    {menuByRole[user.rol as Role]?.map((item) => (
                        <button
                            key={item}
                            onClick={() => setActiveSection(item)}
                            className="block w-full text-left p-2 hover:bg-blue-600 rounded"
                        >
                            {item}
                        </button>
                    ))}
                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-10 text-red-400"
                >
                    Cerrar sesión
                </button>
            </aside>

            <main className="flex-1 p-6">
                {renderContent()}
            </main>
        </div>
    );
}