import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message, Sender } from '../types';
import { User, Sparkles, ExternalLink, Video } from 'lucide-react';
import { Logo } from './Logo';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isBot = message.sender === Sender.Bot;

  return (
    <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} mb-2 group animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex max-w-full md:max-w-[85%] ${isBot ? 'flex-row' : 'flex-row-reverse'} gap-4`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 mt-1 rounded-full flex items-center justify-center ${
          isBot ? 'bg-transparent' : 'bg-gray-200'
        }`}>
          {isBot ? <Logo className="w-8 h-8" /> : <User size={16} className="text-gray-500" />}
        </div>

        {/* Content */}
        <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} w-full`}>
          
          {/* Name Label */}
          {isBot && <span className="text-xs font-semibold text-gray-900 mb-1 ml-1">Idea2Grow AI</span>}

          <div className={`py-2 px-4 rounded-2xl text-[15px] leading-relaxed w-full ${
            isBot 
              ? 'bg-transparent text-gray-800 p-0' // Bot messages are flat text
              : 'bg-gray-100 text-gray-800 rounded-tr-sm' // User messages are gray bubbles
          }`}>
            {message.isLoading ? (
               <div className="flex space-x-2 h-6 items-center px-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            ) : (
              <div className={`prose prose-slate max-w-none prose-p:my-1.5 prose-headings:font-semibold prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline ${!isBot ? 'text-right' : ''}`}>
                <ReactMarkdown>{message.text}</ReactMarkdown>
              </div>
            )}
          </div>

          {/* Sources Section */}
          {!message.isLoading && message.sources && message.sources.length > 0 && (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
              {message.sources.map((source, idx) => {
                const isYoutube = source.uri.includes('youtube.com') || source.uri.includes('youtu.be');
                return (
                  <a
                    key={idx}
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-2.5 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all group/card"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${isYoutube ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                       {isYoutube ? <Video size={14} /> : <ExternalLink size={14} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-900 truncate group-hover/card:text-blue-600 transition-colors">
                        {source.title || "External Source"}
                      </p>
                      <p className="text-[10px] text-gray-500 truncate">
                        {new URL(source.uri).hostname}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};