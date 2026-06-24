import { useState, useRef, useEffect } from 'react';
import { LuSun, LuMoon, LuMonitor } from 'react-icons/lu';
import { useTheme } from '../context/ThemeContext';

const options = [
  { value: 'light', icon: LuSun, label: 'Light' },
  { value: 'dark', icon: LuMoon, label: 'Dark' },
  { value: 'system', icon: LuMonitor, label: 'System' },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const ActiveIcon = options.find((o) => o.value === theme)?.icon || LuMonitor;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 p-3 text-slate-500 hover:text-white hover:bg-slate-900 rounded-xl transition-all"
      >
        <ActiveIcon size={18} />
        <span className="text-sm font-bold flex-1 text-left">Theme</span>
      </button>

      {/* Dropdown Menu (Opens Downwards) */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-2xl z-50 animate-in fade-in zoom-in duration-200">
          {options.map(({ value, icon: Icon, label }) => (
            <button
              key={value}
              onClick={() => {
                setTheme(value);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 p-2 text-sm font-bold rounded-xl transition-all ${
                theme === value
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}