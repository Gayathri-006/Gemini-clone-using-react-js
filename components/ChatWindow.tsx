
import React, { useRef, useEffect } from 'react';
import { Message } from '../types';
import MessageBubble from './MessageBubble';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div 
      className="flex-1 overflow-y-auto pt-24 pb-36 px-4 sm:px-6 md:px-20 lg:px-40 xl:px-64 scroll-smooth"
    >
      {messages.length === 0 && !isLoading && (
        <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
           <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 flex items-center justify-center border border-white/5 relative group">
             <div className="absolute inset-0 bg-purple-500/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
             <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-purple-400 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
           </div>
           <div className="space-y-2">
             <h2 className="text-2xl font-bold text-white tracking-tight">How can I help you today?</h2>
             <p className="text-sm text-gray-400 max-w-xs mx-auto leading-relaxed">
               I'm your AI assistant, ready to help with code, writing, or just to chat.
             </p>
           </div>
        </div>
      )}

      <div className="flex flex-col">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isLoading && (
          <div className="flex justify-start mb-10 gap-5 max-w-[90%] sm:max-w-[75%] animate-in fade-in slide-in-from-left-2 duration-300">
             <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-500/10 border-2 border-purple-500/30 flex items-center justify-center mt-1">
               <div className="w-3.5 h-3.5 bg-purple-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
             </div>
             <div className="flex space-x-1.5 items-center bg-white/5 px-5 py-4 rounded-2xl rounded-tl-none border border-white/5">
               <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
               <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
               <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
             </div>
          </div>
        )}
        {/* Anchor for auto-scrolling */}
        <div ref={messagesEndRef} className="h-4" />
      </div>
    </div>
  );
};

export default ChatWindow;
