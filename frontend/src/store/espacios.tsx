import { create } from "zustand";

const API_URL = "http://localhost:3000/espacios";

export interface Space {
    id: number;
    name: string;
    type: string;
    capacity: number;
    status: string;
    equipment: string;
}

interface SpacesStore {
    spaces: Space[];
    selectedSpace: Space | null;
    loading: boolean;
    error: string | null;

    getAllSpaces: () => Promise<void>;
    getSpaceById: (id: number) => Promise<void>;
    createSpace: (space: Omit<Space, "id">) => Promise<void>;
    updateSpace: (id: number, space: Omit<Space, "id">) => Promise<void>;
    deleteSpace: (id: number) => Promise<void>;
    clearSelectedSpace: () => void;
}

export const useSpacesStore = create<SpacesStore>((set, get) => ({
    spaces: [],
    selectedSpace: null,
    loading: false,
    error: null,

    /* OBTENER TODOS */
    getAllSpaces: async () => {
        try {
            set({ loading: true, error: null });

            const response = await fetch(`${API_URL}/all`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            set({
                spaces: data,
                loading: false
            });

        } catch (error) {
            set({
                error: error instanceof Error ? error.message : "Error al obtener espacios",
                loading: false
            });
        }
    },

    /* OBTENER POR ID */
    getSpaceById: async (id) => {
        try {
            set({ loading: true, error: null });

            const response = await fetch(`${API_URL}/${id}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            set({
                selectedSpace: data,
                loading: false
            });

        } catch (error) {
            set({
                error: error instanceof Error ? error.message : "Error al obtener espacio",
                loading: false
            });
        }
    },

    /* CREAR */
    createSpace: async (space) => {
        try {
            set({ loading: true, error: null });

            const response = await fetch(`${API_URL}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(space)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            await get().getAllSpaces();

        } catch (error) {
            set({
                error: error instanceof Error ? error.message : "Error al crear espacio",
                loading: false
            });
        }
    },

    /* ACTUALIZAR */
    updateSpace: async (id, space) => {
        try {
            set({ loading: true, error: null });

            const response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(space)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            await get().getAllSpaces();

        } catch (error) {
            set({
                error: error instanceof Error ? error.message : "Error al actualizar espacio",
                loading: false
            });
        }
    },

    /* ELIMINAR */
    deleteSpace: async (id) => {
        try {
            set({ loading: true, error: null });

            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            await get().getAllSpaces();

        } catch (error) {
            set({
                error: error instanceof Error ? error.message : "Error al eliminar espacio",
                loading: false
            });
        }
    },

    clearSelectedSpace: () => {
        set({
            selectedSpace: null
        });
    }
}));