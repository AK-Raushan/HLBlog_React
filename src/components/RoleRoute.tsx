import { Navigate } from "react-router-dom";
import { useAuthContext } from "../features/auth/AuthContext";

type RoleRouteProps = {
  allowedRoles: string[];
  children: React.ReactNode;
};

const RoleRoute: React.FC<RoleRouteProps> = ({ allowedRoles, children }) => {
  const { data: response, isLoading } = useAuthContext();

  if (isLoading) return <p>Checking role...</p>;

  const userRole = response?.data?.role;

  if (!userRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  const normalizedUserRole = userRole.toLowerCase();

  const normalizedAllowedRoles = allowedRoles.map((r) =>
    r.toLowerCase()
  );

  const hasAccess = normalizedAllowedRoles.includes(normalizedUserRole);

  if (!hasAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

export default RoleRoute;