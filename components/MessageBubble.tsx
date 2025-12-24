
import React, { useState } from 'react';
import { Message, Role } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === Role.USER;

  // Function to clean markdown artifacts as requested
  const cleanContent = (text: string) => {
    return text
      .replace(/[#*]/g, '') // Remove hashtags and asterisks
      .replace(/\n{3,}/g, '\n\n') // Normalize multiple newlines
      .trim();
  };

  const handleCopy = async () => {
    const textToCopy = isUser ? message.content : cleanContent(message.content);
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex w-full mb-10 ${isUser ? 'justify-end' : 'justify-start'} group/bubble`}>
      <div className={`flex gap-5 max-w-[90%] sm:max-w-[75%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mt-1 border-2 transition-transform duration-300 hover:scale-110 ${
          isUser 
            ? 'bg-[#1e1f20] border-[#3c3d40] text-blue-400' 
            : 'bg-purple-500/10 border-purple-500/30 text-purple-400'
        }`}>
          {isUser ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          ) : (
            <div className="w-3.5 h-3.5 bg-purple-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
          )}
        </div>

        {/* Content Box */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`message-box relative px-5 py-4 rounded-[24px] text-[15px] leading-[1.6] transition-all duration-300 ${
            isUser 
              ? 'bg-[#1e1f20] text-gray-100 rounded-tr-none border-[#3c3d40]' 
              : 'bg-white/5 text-gray-200 rounded-tl-none border-white/5 hover:bg-white/[0.07]'
          }`}>
            <div className="whitespace-pre-wrap">
              {isUser ? message.content : cleanContent(message.content)}
            </div>
            
            {!isUser && (
              <button
                onClick={handleCopy}
                className={`absolute -right-12 top-0 p-2 rounded-xl transition-all duration-200 opacity-0 group-hover/bubble:opacity-100 hover:bg-white/5 ${copied ? 'text-green-400' : 'text-gray-500 hover:text-white'}`}
                title="Copy response"
              >
                {copied ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                )}
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 mt-2 px-2">
            <span className="text-[10px] text-gray-500 tracking-widest font-bold uppercase">
              {isUser ? 'You' : 'Gemini'}
            </span>
            <span className="text-[10px] text-gray-600 font-medium">•</span>
            <span className="text-[10px] text-gray-600 font-medium tracking-wide">
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
