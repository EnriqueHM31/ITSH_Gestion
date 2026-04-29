import { create } from "zustand";

interface User {
    id_usuario: number;
    nombre: string;
    correo: string;
    rol: string;
}

interface AuthState {
    loading: boolean;
    error: string | null;
    isAuthenticated: boolean;
    user: User | null;

    login: (data: { correo: string; password: string }) => Promise<boolean>;
    logout: () => void;
    checkAuth: () => boolean;
}

export const useAuthStore = create<AuthState>((set) => ({
    loading: false,
    error: null,
    isAuthenticated: false,
    user: null,

    login: async (data) => {
        try {
            set({ loading: true, error: null });

            const res = await fetch("http://localhost:3000/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (!res.ok) {
                set({
                    loading: false,
                    error: result.message || "Error de login",
                });
                return false;
            }

            if (result.user) {
                localStorage.setItem("user", JSON.stringify(result.user));

                set({
                    loading: false,
                    isAuthenticated: true,
                    user: result.user,
                });

                return true;
            }

            set({ loading: false });
            return false;
        } catch {
            set({
                loading: false,
                error: "Error de red o servidor",
            });
            return false;
        }
    },

    logout: () => {
        localStorage.removeItem("user");

        set({
            isAuthenticated: false,
            user: null,
        });
    },

    checkAuth: () => {
        const user = localStorage.getItem("user");

        if (!user) {
            set({
                isAuthenticated: false,
                user: null,
            });
            return false;
        }

        set({
            isAuthenticated: true,
            user: JSON.parse(user),
        });

        return true;
    },
}));