
import React, { useState, useRef, useEffect } from 'react';

interface InputBoxProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const InputBox: React.FC<InputBoxProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#0d0d0e] via-[#0d0d0e] to-transparent pt-10 pb-6 px-4 pointer-events-none">
      <div className="max-w-4xl mx-auto relative group pointer-events-auto">
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Gemini anything..."
            disabled={isLoading}
            className="w-full bg-[#1e1f20] text-gray-100 text-sm md:text-base rounded-[28px] py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-purple-500/40 border border-[#3c3d40] transition-all resize-none max-h-[200px] no-scrollbar shadow-2xl"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`absolute right-3 bottom-2.5 p-2.5 rounded-full transition-all duration-300 ${
              input.trim() && !isLoading
                ? 'bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20 scale-100 hover:scale-105 active:scale-95'
                : 'bg-transparent text-gray-500 scale-90'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </form>
        <p className="text-[10px] text-center text-gray-500 mt-2 font-medium tracking-wide">
          Gemini may display inaccurate info. Always check its responses.
        </p>
      </div>
    </div>
  );
};

export default InputBox;
