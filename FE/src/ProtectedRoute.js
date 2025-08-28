import { Outlet, Navigate } from "react-router-dom";

// Cập nhật ProtectedRoute để hỗ trợ Outlet
const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
