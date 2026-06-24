import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import * as LucideIcons from "lucide-react";
import { portalMenuItems } from "../config/menuConfig";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from '../components/ThemeToggle';
import { Avatar } from '../components/Avatar.jsx';

export default function Sidebar({ onLinkClick }) {
  const { can, logout, user } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null); 
  const navigate = useNavigate();

  // Bahar click detect karne ka logic
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const visibleItems = portalMenuItems.filter((item) => {
    if (!item.permission) return true;
    if (item.title === 'Profile') return false; 
    return typeof can === 'function' && can(item.permission);
  });

  // Helper function to handle link clicks and close sidebar on mobile
  const handleLinkClick = () => {
    if (onLinkClick) onLinkClick();
  };

  return (
    <aside className="w-64 bg-slate-950 text-white min-h-screen p-6 shrink-0 flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-black mb-8 tracking-tighter text-blue-500 px-3">
          ONE<span className="text-white">HUB</span>
        </h1>
        
        {/* Theme Toggle integrated here */}
        <div className="mb-6">
          <ThemeToggle />
        </div>
        
        <nav className="space-y-1">
          {visibleItems.map((item) => {
            const Icon = LucideIcons[item.icon];
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleLinkClick} // Closing sidebar on mobile
                end={item.path === '/portal'} 
                className={({ isActive }) =>
                  `flex items-center gap-3.5 p-3.5 rounded-2xl font-bold transition-all ${
                    isActive 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
                      : "text-slate-500 hover:text-white hover:bg-slate-900"
                  }`
                }
              >
                {Icon && <Icon size={20} strokeWidth={2.5} />}
                <span className="text-[15px]">{item.title}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
      
      {/* Bottom Profile Dropdown */}
      <div className="relative mt-auto pt-6 border-t border-slate-900" ref={dropdownRef}>
        <button 
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-slate-900 transition-all"
        >
          <Avatar user={user} className="w-10 h-10 border border-slate-700" />
          <div className="text-left">
            <p className="text-sm font-bold capitalize truncate">{user?.name || "User"}</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Account</p>
          </div>
        </button>

        {dropdownOpen && (
          <div className="absolute bottom-full left-0 w-full mb-2 bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-2xl animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => { navigate('/portal/profile'); setDropdownOpen(false); handleLinkClick(); }}
              className="w-full cursor-pointer flex items-center gap-3 p-3 text-sm font-bold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl"
            >
              <LucideIcons.User size={16} /> Profile
            </button>
            <button 
              onClick={() => { navigate('/portal/change-password'); setDropdownOpen(false); handleLinkClick(); }}
              className="w-full cursor-pointer flex items-center gap-3 p-3 text-sm font-bold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl"
            >
              <LucideIcons.Lock size={16} /> Change Password
            </button>
            <button 
              onClick={() => { logout(); setDropdownOpen(false); handleLinkClick(); }}
              className="w-full cursor-pointer flex items-center gap-3 p-3 text-sm font-bold text-red-400 hover:bg-red-950/30 rounded-xl"
            >
              <LucideIcons.LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}