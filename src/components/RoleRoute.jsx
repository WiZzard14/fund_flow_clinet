import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const homeByRole = {
  supporter: "/dashboard/supporter-home",
  creator: "/dashboard/creator-home",
  admin: "/dashboard/admin-home"
};

export default function RoleRoute({ roles, children }) {
  const { user } = useAuth();
  if (!roles.includes(user?.role)) return <Navigate to={homeByRole[user?.role] || "/"} replace />;
  return children;
}
