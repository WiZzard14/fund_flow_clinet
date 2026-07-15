import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function DashboardRedirect() {
  const { user } = useAuth();
  const routes = { supporter: "/dashboard/supporter-home", creator: "/dashboard/creator-home", admin: "/dashboard/admin-home" };
  return <Navigate to={routes[user.role]} replace />;
}
