import React from 'react';
import { ChatInterface } from './components/ChatInterface';
import { Logo } from './components/Logo';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-slate-900">
      
      {/* Platform Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-3">
          <Logo className="w-8 h-8" />
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-none tracking-tight text-gray-900">Idea2Grow</span>
            <span className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">AI Assistant</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <span className="hover:text-blue-600 cursor-pointer transition-colors">Business Ideas</span>
          <span className="hover:text-blue-600 cursor-pointer transition-colors">Growth Strategies</span>
          <span className="hover:text-blue-600 cursor-pointer transition-colors">Blog</span>
        </div>
        <div className="w-8"></div> {/* Spacer for balance on mobile */}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:flex-row relative overflow-hidden">
        
        {/* Left Side: Context / Branding (Desktop only) */}
        <div className="hidden md:flex md:w-1/3 lg:w-2/5 flex-col justify-center p-12 lg:p-16 bg-gradient-to-br from-slate-50 to-blue-50/50 border-r border-gray-100 relative">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-green-200/20 rounded-full blur-3xl" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 space-y-8 max-w-lg">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                Ideas that help you <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-600">
                  grow smarter
                </span> <br/>
                every day.
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Your intelligent partner for business success. Survey our entire knowledge base, get instant growth strategies, and find the perfect video insights in seconds.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Instant Answers</h3>
                  <p className="text-sm text-gray-500">Real-time analysis of Idea2Grow & the web</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Video Intelligence</h3>
                  <p className="text-sm text-gray-500">Curated YouTube recommendations</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Chat */}
        <div className="flex-1 bg-white relative">
          <ChatInterface />
        </div>
      </main>
    </div>
  );
}

export default App;