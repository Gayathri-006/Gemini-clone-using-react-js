
import React from 'react';
import { ChatSession } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  sessions, 
  activeSessionId, 
  onSelectSession, 
  onNewChat, 
  onDeleteSession,
  isOpen,
  onToggle
}) => {
  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-[70] w-72 bg-[#171717] border-r border-white/5 
        transform transition-all duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:w-0 md:opacity-0 md:pointer-events-none'}
        md:relative md:translate-x-0
      `}
    >
      {/* Sidebar Top Header - Matches Main Header Height */}
      <div className="h-[64px] px-6 flex items-center flex-shrink-0 border-b border-white/5 md:border-none">
        <button 
          onClick={onToggle}
          title="Close sidebar"
          className="p-2 -ml-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
            <path d="M15 10l-3 3 3 3"></path>
          </svg>
        </button>
        <div className="ml-4 flex items-center gap-2">
           <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
             <span className="text-white font-bold text-[10px]">G</span>
           </div>
           <span className="text-sm font-bold text-gray-200">Gemini</span>
        </div>
      </div>

      {/* New Chat Section */}
      <div className="p-4 flex-shrink-0">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center justify-start gap-3 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all text-sm font-semibold group shadow-sm active:scale-95"
        >
          <div className="p-1 bg-white/10 rounded-lg group-hover:bg-purple-500/20 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>
          <span className="text-gray-200 group-hover:text-white">New Chat</span>
        </button>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto px-3 space-y-1 no-scrollbar flex flex-col">
        <div className="px-3 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2 flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          History
        </div>
        
        <div className="space-y-1">
          {sessions.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-xs text-gray-600 italic">No recent chats</p>
            </div>
          ) : (
            sessions
              .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
              .map((session) => (
                <div 
                  key={session.id}
                  className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all border ${
                    activeSessionId === session.id 
                      ? 'bg-purple-500/10 text-white border-purple-500/30' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-gray-200 border-transparent'
                  }`}
                  onClick={() => onSelectSession(session.id)}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 flex-shrink-0 ${activeSessionId === session.id ? 'text-purple-400' : 'text-gray-500'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <span className="text-sm truncate font-medium">{session.title}</span>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(session.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-all"
                    title="Delete chat"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              ))
          )}
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-white/5 flex-shrink-0">
        <div className="flex items-center gap-3 px-2 py-2 group cursor-pointer">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-xs font-bold shadow-lg shadow-purple-500/10 transform transition-transform group-hover:scale-105">
            {localStorage.getItem('gemini_user')?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs font-bold text-gray-200 truncate">{localStorage.getItem('gemini_user')}</span>
            <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">Active Plan</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
