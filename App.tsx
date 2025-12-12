import React, { useState } from 'react';
import { ViewMode } from './types';
import HomeInterface from './components/HomeInterface';
import ChatInterface from './components/ChatInterface';
import QuizInterface from './components/QuizInterface';
import FlashcardInterface from './components/FlashcardInterface';
import CoursesInterface from './components/CoursesInterface';
import AboutInterface from './components/AboutInterface';
import ContactInterface from './components/ContactInterface';
import FeedbackInterface from './components/FeedbackInterface';
import LoginInterface from './components/LoginInterface';
import ResourceViewer from './components/ResourceViewer';
import Logo from './components/Logo';
import { 
  MessageSquare, 
  BrainCircuit, 
  Layers, 
  Menu,
  X,
  Home,
  Info,
  Mail,
  ThumbsUp,
  Library,
  LogOut,
  User,
  Cpu,
  Cloud
} from './components/Icons';
import { AI_QUESTION_PAPER_TEXT, AI_QUESTION_PAPER_TITLE } from './data/ai_material';
import { CLOUD_QUESTION_PAPER_TEXT, CLOUD_QUESTION_PAPER_TITLE } from './data/cloud_material';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<{name: string, email: string} | null>(null);
  const [currentView, setCurrentView] = useState<ViewMode>(ViewMode.HOME);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogin = (email: string) => {
      // Mock login logic - take text before @ as name
      const name = email.split('@')[0];
      setCurrentUser({
          name: name.charAt(0).toUpperCase() + name.slice(1),
          email: email
      });
      setIsAuthenticated(true);
      setCurrentView(ViewMode.HOME);
  };

  const handleLogout = () => {
      setIsAuthenticated(false);
      setCurrentUser(null);
      setCurrentView(ViewMode.HOME);
  };

  // Grouped Navigation for better UI
  const navGroups = [
    {
        title: "Main",
        items: [
            { id: ViewMode.HOME, label: 'Home', icon: Home, color: 'text-blue-400' },
            { id: ViewMode.COURSES, label: 'Courses', icon: Library, color: 'text-pink-400' },
        ]
    },
    {
        title: "Resources",
        items: [
            { id: ViewMode.AI_RESOURCE, label: 'Artificial Intelligence', icon: Cpu, color: 'text-indigo-400' },
            { id: ViewMode.CLOUD_RESOURCE, label: 'Cloud Computing', icon: Cloud, color: 'text-sky-400' },
        ]
    },
    {
        title: "Study Tools",
        items: [
            { id: ViewMode.TUTOR, label: 'AI Tutor', icon: MessageSquare, color: 'text-indigo-400' },
            { id: ViewMode.QUIZ, label: 'Quiz Gen', icon: BrainCircuit, color: 'text-emerald-400' },
            { id: ViewMode.FLASHCARDS, label: 'Flashcards', icon: Layers, color: 'text-amber-400' },
        ]
    },
    {
        title: "Support",
        items: [
            { id: ViewMode.ABOUT, label: 'About', icon: Info, color: 'text-slate-400' },
            { id: ViewMode.CONTACT, label: 'Contact', icon: Mail, color: 'text-slate-400' },
            { id: ViewMode.FEEDBACK, label: 'Feedback', icon: ThumbsUp, color: 'text-slate-400' },
        ]
    }
  ];

  const handleNavClick = (mode: ViewMode) => {
    setCurrentView(mode);
    setMobileMenuOpen(false);
  };

  if (!isAuthenticated) {
      return <LoginInterface onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-100 overflow-hidden font-sans">
      
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/80 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:relative z-50 w-64 h-full bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="cursor-pointer" onClick={() => handleNavClick(ViewMode.HOME)}>
             <Logo iconSize={6} textSize="text-xl" />
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="ml-auto lg:hidden text-slate-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="mb-6">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">{group.title}</h3>
                <div className="space-y-1">
                    {group.items.map((item) => (
                        <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`
                            w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                            ${currentView === item.id 
                            ? 'bg-slate-800 text-white shadow-md border border-slate-700' 
                            : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}
                        `}
                        >
                        <item.icon className={`w-5 h-5 ${currentView === item.id ? item.color : 'text-slate-500 group-hover:text-slate-400'}`} />
                        <span className="font-medium text-sm">{item.label}</span>
                        {currentView === item.id && (
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-sm shadow-indigo-400/50" />
                        )}
                        </button>
                    ))}
                </div>
            </div>
          ))}
        </nav>

        {/* User / Logout Section */}
        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/50 mb-2">
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                    <User className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                    <p className="text-sm font-medium text-white truncate">{currentUser?.name}</p>
                    <p className="text-xs text-slate-500 truncate">{currentUser?.email}</p>
                </div>
             </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur flex items-center px-4 justify-between sticky top-0 z-30">
             <div className="flex items-center gap-3">
                <button onClick={() => setMobileMenuOpen(true)} className="p-2 -ml-2 text-slate-400">
                    <Menu className="w-6 h-6" />
                </button>
                <Logo iconSize={5} textSize="text-lg" />
             </div>
        </header>

        {/* View Container */}
        <div className="flex-1 overflow-hidden relative">
            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.HOME ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.HOME && <HomeInterface setView={setCurrentView} />}
            </div>
            
            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.COURSES ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.COURSES && <CoursesInterface />}
            </div>

            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.AI_RESOURCE ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.AI_RESOURCE && (
                    <ResourceViewer 
                        title={AI_QUESTION_PAPER_TITLE} 
                        content={AI_QUESTION_PAPER_TEXT} 
                        resourceType="ai" 
                    />
                )}
            </div>

            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.CLOUD_RESOURCE ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.CLOUD_RESOURCE && (
                    <ResourceViewer 
                        title={CLOUD_QUESTION_PAPER_TITLE} 
                        content={CLOUD_QUESTION_PAPER_TEXT} 
                        resourceType="cloud" 
                    />
                )}
            </div>

            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.TUTOR ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.TUTOR && <ChatInterface />}
            </div>
            
            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.QUIZ ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.QUIZ && <QuizInterface />}
            </div>
            
            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.FLASHCARDS ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.FLASHCARDS && <FlashcardInterface />}
            </div>

            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.ABOUT ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.ABOUT && <AboutInterface />}
            </div>

            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.CONTACT ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.CONTACT && <ContactInterface />}
            </div>

            <div className={`h-full w-full transition-opacity duration-300 ${currentView === ViewMode.FEEDBACK ? 'opacity-100 z-10' : 'opacity-0 absolute inset-0 -z-10'}`}>
                {currentView === ViewMode.FEEDBACK && <FeedbackInterface />}
            </div>
        </div>
      </main>

      {/* Global CSS for 3D Flip & Animations */}
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
}

export default App;