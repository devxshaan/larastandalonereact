import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  // Agar user nahi hai, toh hi redirect karo
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Agar user hai, toh page render karo
  return children;
}