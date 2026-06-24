// src/components/Header.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-slate-900 border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-white">My App</Link>
        
        <nav className="flex items-center gap-6">
          <Link to="/login" className="text-slate-300 hover:text-white font-medium">Login</Link>
          <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-bold hover:bg-blue-700 transition">Register</Link>
        </nav>
      </div>
    </header>
  );
}