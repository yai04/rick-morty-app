import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children, publica = false }) {
  const { usuario } = useAuth();
  if (publica && usuario) return <Navigate to="/" replace />;
  if (!publica && !usuario) return <Navigate to="/login" replace />;
  return children;
}
