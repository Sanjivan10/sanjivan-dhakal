import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, ArrowRight, Video, ExternalLink, RefreshCw } from 'lucide-react';
import { Message, Sender } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import { MessageBubble } from './MessageBubble';

export const ChatInterface: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: Sender.Bot,
      text: "Hello! I'm the **Idea2Grow AI**. \n\nI'm here to provide you with **ideas that help you grow smarter every day**. \n\nAsk me about business trends, survey our blog for specific strategies, or request video guides. How can I assist your growth today?",
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');

    // Add User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: Sender.User,
      text: userText,
      timestamp: new Date(),
    };

    // Add Placeholder Bot Message
    const botPlaceholderId = (Date.now() + 1).toString();
    const botPlaceholder: Message = {
      id: botPlaceholderId,
      sender: Sender.Bot,
      text: '',
      timestamp: new Date(),
      isLoading: true,
    };

    setMessages(prev => [...prev, userMsg, botPlaceholder]);
    setIsLoading(true);

    try {
      // Prepare history for API
      const history = messages
        .filter(m => !m.isLoading && !m.isError)
        .map(m => ({
          role: m.sender === Sender.User ? 'user' : 'model',
          parts: [{ text: m.text }]
        }));

      // Call API
      const response = await sendMessageToGemini(userText, history);

      // Update Bot Message
      setMessages(prev => 
        prev.map(msg => 
          msg.id === botPlaceholderId 
            ? { ...msg, text: response.text, sources: response.sources, isLoading: false } 
            : msg
        )
      );

    } catch (error) {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === botPlaceholderId 
            ? { ...msg, text: "I'm having trouble connecting right now. Please try again.", isError: true, isLoading: false } 
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestions = [
    "Survey site for low-cost startup ideas",
    "Find a video on scaling a business",
    "What are the best marketing strategies?",
    "Summarize recent blog posts"
  ];

  return (
    <div className="flex flex-col h-full relative">
      
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-12 md:py-8 scrollbar-hide pb-32">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map(msg => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area (Floating at bottom) */}
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-white via-white to-transparent pt-12 pb-6 px-4 md:px-8">
        <div className="max-w-3xl mx-auto space-y-4">
          
          {/* Suggestions */}
          {messages.length < 3 && (
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mask-fade-right">
              {suggestions.map((s, i) => (
                <button 
                  key={i}
                  onClick={() => setInput(s)}
                  className="whitespace-nowrap px-4 py-2 bg-gray-50 hover:bg-white text-sm text-gray-600 hover:text-blue-600 border border-gray-200 hover:border-blue-200 rounded-xl transition-all shadow-sm flex items-center gap-2 group"
                >
                  <Sparkles size={14} className="text-yellow-500 opacity-50 group-hover:opacity-100" />
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <div className="relative flex items-end gap-2 bg-white p-2 rounded-[28px] border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.08)] focus-within:shadow-[0_8px_30px_rgb(59,130,246,0.15)] focus-within:border-blue-300 transition-all duration-300">
            <div className="pl-4 pb-3 text-gray-400">
              <Sparkles size={20} className={isLoading ? "animate-pulse text-blue-500" : ""} />
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about business, growth, or survey the website..."
              className="w-full bg-transparent border-0 focus:ring-0 text-gray-800 placeholder-gray-400 resize-none py-3 px-2 max-h-40 min-h-[48px] text-base"
              rows={1}
              style={{ minHeight: '48px' }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className={`p-3 rounded-full flex-shrink-0 transition-all duration-200 mb-1 mr-1 ${
                input.trim() && !isLoading
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md transform hover:scale-105' 
                  : 'bg-gray-100 text-gray-300'
              }`}
            >
              {isLoading ? <RefreshCw size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
          
          <div className="text-center">
            <p className="text-[11px] text-gray-400 font-medium">
              AI can make mistakes. Consider checking important information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};