import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function PrivateRoute() {
  const { currentUser } = useSelector((state) => state.user);
  const { pathname } = useLocation();
  return currentUser ? <Outlet /> : <Navigate to="/sign-in" state={{ from: pathname }} replace />;
}
