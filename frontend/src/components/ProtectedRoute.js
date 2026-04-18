// src/components/ProtectedRoute.js
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  // ⏳ Wait until auth is checked (prevents redirect flicker)
  if (loading) return null;

  // 🚫 Not logged in → go to login
  if (!user) return <Navigate to="/login" replace />;

  // 🚫 Wrong role → go home
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // ✅ Allowed
  return children;
};

export default ProtectedRoute;