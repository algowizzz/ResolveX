import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const PublicOnlyRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};
