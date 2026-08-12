import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../auth/AuthProvider";

export default function ProtectedRoute({
  roles,
  permission,
}) {
  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (
    roles &&
    !roles.includes(user.role)
  ) {
    return (
      <Navigate
        to="/403"
        replace
      />
    );
  }

  if (
    permission &&
    !user.permissions?.includes(permission)
  ) {
    return (
      <Navigate
        to="/403"
        replace
      />
    );
  }

  return <Outlet />;
}