
import React, { useState, useCallback, useEffect, useMemo } from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import InputBox from './components/InputBox';
import Sidebar from './components/Sidebar';
import AuthPage from './components/AuthPage';
import { geminiService } from './services/geminiService';
import { Message, Role, ChatSession } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<string | null>(localStorage.getItem('gemini_user'));
  
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('gemini_sessions');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((s: any) => ({
          ...s,
          updatedAt: new Date(s.updatedAt),
          messages: s.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }))
        }));
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [activeSessionId, setActiveSessionId] = useState<string | null>(() => {
    return localStorage.getItem('gemini_active_session_id');
  });

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync sessions to localStorage
  useEffect(() => {
    localStorage.setItem('gemini_sessions', JSON.stringify(sessions));
  }, [sessions]);

  // Sync active session ID
  useEffect(() => {
    if (activeSessionId) {
      localStorage.setItem('gemini_active_session_id', activeSessionId);
    } else {
      localStorage.removeItem('gemini_active_session_id');
    }
  }, [activeSessionId]);

  const activeSession = useMemo(() => 
    sessions.find(s => s.id === activeSessionId) || null
  , [sessions, activeSessionId]);

  const handleLogout = () => {
    localStorage.removeItem('gemini_user');
    localStorage.removeItem('gemini_active_session_id');
    setUser(null);
  };

  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  const handleNewChat = useCallback(() => {
    setActiveSessionId(null);
    if (window.innerWidth < 768) setSidebarOpen(false);
  }, []);

  const handleSelectSession = useCallback((id: string) => {
    setActiveSessionId(id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  }, []);

  const handleDeleteSession = useCallback((id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    if (activeSessionId === id) {
      setActiveSessionId(null);
    }
  }, [activeSessionId]);

  const handleSendMessage = useCallback(async (text: string) => {
    let currentId = activeSessionId;
    let currentHistory: Message[] = activeSession ? activeSession.messages : [];

    if (!currentId) {
      const newId = Date.now().toString();
      const newSession: ChatSession = {
        id: newId,
        title: text.length > 40 ? text.substring(0, 40) + '...' : text,
        messages: [],
        updatedAt: new Date(),
      };
      setSessions(prev => [newSession, ...prev]);
      currentId = newId;
      setActiveSessionId(newId);
    }

    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: Role.USER,
      content: text,
      timestamp: new Date(),
    };

    setSessions(prev => prev.map(s => 
      s.id === currentId 
        ? { ...s, messages: [...s.messages, userMessage], updatedAt: new Date() }
        : s
    ));

    setIsLoading(true);
    setError(null);

    try {
      const response = await geminiService.sendMessage(text, currentHistory);
      
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        role: Role.MODEL,
        content: response,
        timestamp: new Date(),
      };

      setSessions(prev => prev.map(s => 
        s.id === currentId 
          ? { ...s, messages: [...s.messages, aiMessage], updatedAt: new Date() }
          : s
      ));
    } catch (err: any) {
      console.error(err);
      setError(err.message);
      
      const errorMessage: Message = {
        id: `err-${Date.now()}`,
        role: Role.MODEL,
        content: `Error: ${err.message}. Please check your connection or API key.`,
        timestamp: new Date(),
      };
      
      setSessions(prev => prev.map(s => 
        s.id === currentId 
          ? { ...s, messages: [...s.messages, errorMessage], updatedAt: new Date() }
          : s
      ));
    } finally {
      setIsLoading(false);
    }
  }, [activeSessionId, activeSession, sessions]);

  if (!user) {
    return <AuthPage onLogin={setUser} />;
  }

  return (
    <div className="flex h-screen bg-[#0d0d0e] text-gray-100 overflow-hidden font-['Outfit']">
      <Sidebar 
        sessions={sessions} 
        activeSessionId={activeSessionId}
        onSelectSession={handleSelectSession}
        onNewChat={handleNewChat}
        onDeleteSession={handleDeleteSession}
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
      />

      <div className="flex-1 flex flex-col relative h-full overflow-hidden">
        <Header 
          onLogout={handleLogout} 
          onToggleSidebar={toggleSidebar} 
          isSidebarOpen={isSidebarOpen}
        />
        
        <main className="flex-1 flex flex-col relative overflow-hidden">
          <ChatWindow 
            messages={activeSession ? activeSession.messages : []} 
            isLoading={isLoading} 
          />
          <InputBox 
            onSendMessage={handleSendMessage} 
            isLoading={isLoading} 
          />
        </main>

        {error && (
          <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-red-500/20 border border-red-500/40 text-red-300 px-4 py-2 rounded-full text-xs font-medium backdrop-blur-md">
              Connection issue. Check your settings.
            </div>
          </div>
        )}
      </div>

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-60 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </div>
  );
};

export default App;
