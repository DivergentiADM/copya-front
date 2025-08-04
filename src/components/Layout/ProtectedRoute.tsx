import { Navigate, Outlet } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';

interface ProtectedRouteProps {
  allowedRoles: string[];
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { user } = useUserStore();
    
  if (!user) {
    // Redirect to the login page if not authenticated.
    return <Navigate to="/login" replace />;
  }

  // Fallback to a guest role if the user object or role is not defined.
  const userRole = user?.role || 'guest'; 
  const isAuthorized = allowedRoles.includes(userRole);

  if (!isAuthorized) {
    // If the user is authenticated but not authorized, redirect to the main landing page.
    // A dedicated "Unauthorized" page could be created for a better user experience.
    return <Navigate to="/" replace />; 
  }

  // If authenticated and authorized, render the child routes.
  return <Outlet />;
};
