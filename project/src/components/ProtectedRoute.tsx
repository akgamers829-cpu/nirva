
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../utils/roleUtils';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  requiredRole?: UserRole;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles, 
  requiredRole 
}) => {
  const { user, userRole, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    navigate('/login');
    return null;
  }

  // Check if user has required role
  if (requiredRole && userRole !== requiredRole) {
    navigate('/dashboard');
    return null;
  }

  // Check if user role is in allowed roles
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    navigate('/dashboard');
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
