
import React from 'react';

interface HeaderProps {
  onLogout: () => void;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ onLogout, onToggleSidebar, isSidebarOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d0e]/80 backdrop-blur-xl border-b border-white/5 py-3 px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button 
          onClick={onToggleSidebar}
          title={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
        >
          {isSidebarOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><path d="M15 10l-3 3 3 3"></path></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><path d="M12 10l3 3-3 3"></path></svg>
          )}
        </button>
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <span className="text-white font-bold text-sm tracking-tighter">G</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-lg font-bold tracking-tight text-white leading-none">Gemini</h1>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={onLogout}
          className="text-xs font-medium text-gray-400 hover:text-white px-4 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-200"
        >
          Sign Out
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-b from-gray-700 to-gray-800 flex items-center justify-center border border-white/10">
           <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </div>
      </div>
    </header>
  );
};

export default Header;
