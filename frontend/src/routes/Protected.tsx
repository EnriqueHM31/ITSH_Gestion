import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/auth";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuthStore();

    const user = localStorage.getItem("user");

    if (!isAuthenticated && !user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}