
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { adminApi } from "../../services/adminApi";

export default function ProtectedAdminRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
      try {
        await adminApi.getMe();

        if (active) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        if (active) {
          setIsAuthenticated(false);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    verifyAdmin();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm font-medium text-gray-500">
          Verifying admin session...
        </p>
      </div>
    );
  }

  return isAuthenticated
    ? <Outlet />
    : <Navigate to="/admin/login" replace />;
}
