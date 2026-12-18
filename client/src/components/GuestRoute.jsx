import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

// Signed-in people skip the sign-in pages, including right after signing in.
export default function GuestRoute() {
  const { currentUser } = useSelector((state) => state.user);
  const { state } = useLocation();
  return currentUser ? <Navigate to={state?.from || "/"} replace /> : <Outlet />;
}
