import React from 'react';
import { ViewMode } from '../types';
import { MessageSquare, BrainCircuit, Layers, Library, Sparkles } from './Icons';

interface HomeInterfaceProps {
  setView: (view: ViewMode) => void;
}

const HomeInterface: React.FC<HomeInterfaceProps> = ({ setView }) => {
  return (
    <div className="h-full bg-slate-900 overflow-y-auto">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-indigo-900/40 to-slate-900 px-6 py-12 sm:px-12 sm:py-20">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" /> AI-Powered Learning v2.0
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 tracking-tight">
                Master any subject with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Acadify</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                Your all-in-one personalized learning companion. Generate quizzes, study flashcards, and chat with an expert AI tutor to accelerate your education.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
                <button 
                    onClick={() => setView(ViewMode.COURSES)}
                    className="px-8 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                >
                    Start a New Course
                </button>
                <button 
                    onClick={() => setView(ViewMode.TUTOR)}
                    className="px-8 py-3 bg-slate-800 text-white border border-slate-700 rounded-xl font-semibold hover:bg-slate-750 hover:border-slate-600 transition-all"
                >
                    Ask Tutor
                </button>
            </div>
        </div>
        {/* Decorative background blur */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl opacity-50 mix-blend-screen"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-50 mix-blend-screen"></div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-white mb-8">Study Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div 
                onClick={() => setView(ViewMode.TUTOR)}
                className="group bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-indigo-500/50 hover:bg-slate-800/80 transition-all cursor-pointer relative overflow-hidden"
            >
                <div className="bg-indigo-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">AI Tutor</h3>
                <p className="text-slate-400 text-sm">Chat naturally with an expert AI to resolve doubts and get detailed explanations.</p>
            </div>

            <div 
                onClick={() => setView(ViewMode.QUIZ)}
                className="group bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all cursor-pointer relative overflow-hidden"
            >
                <div className="bg-emerald-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <BrainCircuit className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Quiz Generator</h3>
                <p className="text-slate-400 text-sm">Test your knowledge with instant, AI-generated multiple choice quizzes.</p>
            </div>

            <div 
                onClick={() => setView(ViewMode.FLASHCARDS)}
                className="group bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-amber-500/50 hover:bg-slate-800/80 transition-all cursor-pointer relative overflow-hidden"
            >
                <div className="bg-amber-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Layers className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Smart Flashcards</h3>
                <p className="text-slate-400 text-sm">Memorize concepts faster with generated flashcard decks for any topic.</p>
            </div>
        </div>
      </div>

      {/* Stats/Info Section */}
      <div className="border-t border-slate-800 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div className="p-4">
                    <div className="text-3xl font-bold text-white mb-1">24/7</div>
                    <div className="text-sm text-slate-500">AI Availability</div>
                </div>
                <div className="p-4">
                    <div className="text-3xl font-bold text-white mb-1">Instant</div>
                    <div className="text-sm text-slate-500">Content Generation</div>
                </div>
                <div className="p-4">
                    <div className="text-3xl font-bold text-white mb-1">Smart</div>
                    <div className="text-sm text-slate-500">Context Awareness</div>
                </div>
                <div className="p-4">
                    <div className="text-3xl font-bold text-white mb-1">100%</div>
                    <div className="text-sm text-slate-500">Dark Mode Optimized</div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HomeInterface;