import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function HomeRedirect() {
  const { isAuthenticated, user } = useContext(AuthContext);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Navigate
      to={user?.role === "ADMIN" ? "/admin/dashboard" : "/dashboard"}
      replace
    />
  );
}

export default HomeRedirect;
