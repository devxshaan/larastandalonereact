import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, ChevronDown, User, Lock, LogOut } from 'lucide-react';
import { Avatar } from './Avatar';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

export default function HeaderDash({ onMenuClick }) {
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  // Click Outside Logic
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex justify-between items-center py-3 px-4 md:px-6 bg-white/50 dark:bg-[#0f172a]/50 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30">
      
      {/* Mobile Menu Toggle */}
      <button onClick={onMenuClick} className="md:hidden p-2 text-slate-400">
        <Menu size={20} />
      </button>

      <div className="flex-1" />

      {/* Right Side Items */}
      <div className="flex items-center gap-4">
        <ThemeToggle />
        
        <button className="p-2 text-slate-500 hover:text-indigo-500 transition-colors">
          <Bell size={18} />
        </button>

        {/* Avatar Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setDropdown(!dropdown)} 
            className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <Avatar className="w-8 h-8 border border-slate-700" />
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          {dropdown && (
            <div className="absolute top-full right-0 mt-3 w-48 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-2 z-50 animate-in fade-in zoom-in duration-200">
              <button 
                onClick={() => { navigate('/portal/profile'); setDropdown(false); }} 
                className="w-full flex items-center gap-3 p-2 text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl cursor-pointer transition-colors"
              >
                <User size={16} /> Profile
              </button>
              <button 
                onClick={() => { navigate('/portal/change-password'); setDropdown(false); }} 
                className="w-full flex items-center gap-3 p-2 text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl cursor-pointer transition-colors"
              >
                <Lock size={16} /> Security
              </button>
              <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>
              <button 
                onClick={() => { logout(); setDropdown(false); }} 
                className="w-full flex items-center gap-3 p-2 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl cursor-pointer transition-colors"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}