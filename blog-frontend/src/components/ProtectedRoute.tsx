import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/userAuth';

const ProtectedRoute = () => {
  const { token } = useAuth();

  // If there's a token, render the child route (Outlet).
  // Otherwise, redirect to the /login page.
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;