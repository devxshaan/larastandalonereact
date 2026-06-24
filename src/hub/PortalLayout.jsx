import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import HeaderDash from '../components/HeaderDash';

export default function PortalLayout() {
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#0f172a]">
    
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={() => setIsSidebarOpen(false)} 
        />
      )}

      
      <div className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out md:relative md:transform-none ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <Sidebar onLinkClick={() => setIsSidebarOpen(false)} />
      </div>
      
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        <HeaderDash onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8 no-scrollbar">
          <Outlet />
        </div>
      </main>
    </div>
  );
}