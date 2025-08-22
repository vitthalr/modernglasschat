import React, { useState } from 'react';

const ChatInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="p-6 border-t border-white/10">
      <form onSubmit={handleSubmit} className="flex items-end space-x-4">
        <div className="flex-1 relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            className="w-full glass-dark rounded-2xl px-4 py-3 pr-12 text-white placeholder-white/50 resize-none min-h-[50px] max-h-32 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all duration-200"
            rows="1"
          />
          <div className="absolute right-3 bottom-3 text-white/40 text-xs">
            Enter to send
          </div>
        </div>
        
        <button
          type="submit"
          disabled={!message.trim()}
          className="glass-dark rounded-2xl p-3 text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 group animate-pulse-glow"
        >
          <svg 
            className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" 
            />
          </svg>
        </button>
      </form>
      
      {/* Quick actions */}
      <div className="mt-3 flex flex-wrap gap-2">
        {['Hello!', 'How are you?', 'Tell me a joke', 'Help me code'].map((quickMessage) => (
          <button
            key={quickMessage}
            onClick={() => setMessage(quickMessage)}
            className="glass-dark rounded-full px-3 py-1 text-sm text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200"
          >
            {quickMessage}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatInput;
