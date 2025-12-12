import React, { useState } from 'react';
import { generateFlashcardSet } from '../services/gemini';
import { Flashcard } from '../types';
import { Layers, RefreshCw, ChevronLeft, ChevronRight, RefreshCw as RotateIcon } from './Icons';

const FlashcardInterface: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [error, setError] = useState('');

  const generateCards = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setError('');
    setCards([]);
    setCurrentIndex(0);
    setIsFlipped(false);

    try {
      const generatedCards = await generateFlashcardSet(topic);
      setCards(generatedCards);
    } catch (err) {
      setError('Failed to generate cards. Try a different topic.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const nextCard = () => {
    if (currentIndex < cards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(c => c + 1), 150);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(c => c - 1), 150);
    }
  };

  const reset = () => {
    setCards([]);
    setTopic('');
  };

  if (cards.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-full p-6 text-center animate-fadeIn">
        <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 max-w-md w-full shadow-2xl">
            <div className="bg-amber-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Layers className="w-8 h-8 text-amber-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Smart Flashcards</h2>
            <p className="text-slate-400 mb-8">Master terminology and concepts. Enter a subject and AI will build a deck for you.</p>
            
            <div className="space-y-4">
                <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Subject (e.g., Spanish Verbs, Anatomy)..."
                className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-all"
                onKeyDown={(e) => e.key === 'Enter' && generateCards()}
                />
                <button
                onClick={generateCards}
                disabled={!topic.trim() || isLoading}
                className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                {isLoading ? (
                    <>
                    <RefreshCw className="w-5 h-5 animate-spin" /> Creating Deck...
                    </>
                ) : (
                    'Create Deck'
                )}
                </button>
                {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-slate-900">
        <div className="p-6">
            <div className="flex items-center justify-between mb-8 max-w-3xl mx-auto">
                <h2 className="text-xl font-bold text-white capitalize flex items-center gap-2">
                    <Layers className="w-5 h-5 text-amber-500" />
                    {topic} Deck
                </h2>
                <button onClick={reset} className="text-slate-400 hover:text-white text-sm">Close Deck</button>
            </div>

            <div className="max-w-2xl mx-auto w-full aspect-[3/2] relative perspective-1000">
                <div 
                    className={`relative w-full h-full transition-transform duration-500 transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
                    onClick={() => setIsFlipped(!isFlipped)}
                >
                    {/* Front */}
                    <div className="absolute w-full h-full backface-hidden bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl flex flex-col items-center justify-center p-8 text-center group hover:border-amber-500/50 transition-colors">
                        <div className="absolute top-4 left-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Question</div>
                        <div className="absolute top-4 right-4 text-slate-600">
                             <RotateIcon className="w-5 h-5" />
                        </div>
                        <p className="text-2xl md:text-3xl font-semibold text-white">{cards[currentIndex].front}</p>
                        <p className="text-slate-500 text-sm mt-6 group-hover:text-amber-500 transition-colors">Click to flip</p>
                    </div>

                    {/* Back */}
                    <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-amber-900/20 to-slate-800 rounded-3xl border border-amber-500/30 shadow-2xl flex flex-col items-center justify-center p-8 text-center">
                        <div className="absolute top-4 left-4 text-xs font-bold text-amber-500 uppercase tracking-widest">Answer</div>
                         <div className="absolute top-4 right-4 text-slate-600">
                             <RotateIcon className="w-5 h-5" />
                        </div>
                        <p className="text-xl md:text-2xl text-slate-200 leading-relaxed">{cards[currentIndex].back}</p>
                    </div>
                </div>
            </div>

            <div className="max-w-2xl mx-auto w-full mt-8 flex items-center justify-between">
                <button 
                    onClick={prevCard} 
                    disabled={currentIndex === 0}
                    className="p-4 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white transition-all border border-slate-700"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                
                <span className="text-slate-400 font-mono">
                    {currentIndex + 1} / {cards.length}
                </span>

                <button 
                    onClick={nextCard} 
                    disabled={currentIndex === cards.length - 1}
                    className="p-4 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white transition-all border border-slate-700"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>
            
            <div className="mt-8 text-center">
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden max-w-2xl mx-auto">
                    <div 
                        className="bg-amber-500 h-full transition-all duration-300" 
                        style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
                    />
                </div>
            </div>
        </div>
    </div>
  );
};

export default FlashcardInterface;