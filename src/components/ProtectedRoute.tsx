import { Navigate } from "react-router-dom";
import { useAuthContext } from "../features/auth/AuthContext";

export default function ProtectedRoute({ children }: any) {
  const { data, isLoading, isError } = useAuthContext();

  if (isLoading) return <p>Checking auth...</p>;

  if (isError || !data) {
    return <Navigate to="/login" replace />;
  }

  return children;
}