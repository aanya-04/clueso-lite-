import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useGlobalPage } from '../contexts/PageContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useGlobalPage();
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;
  return children;
};

export default ProtectedRoute;