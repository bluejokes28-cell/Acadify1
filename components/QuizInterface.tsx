import React, { useState, useEffect } from 'react';
import { generateQuizQuestions, generateQuizFromContext } from '../services/gemini';
import { QuizQuestion, QuizState } from '../types';
import { BrainCircuit, CheckCircle, XCircle, RefreshCw, FileText } from './Icons';
import { AI_QUESTION_PAPER_TEXT, AI_QUESTION_PAPER_TITLE } from '../data/ai_material';
import { CLOUD_QUESTION_PAPER_TEXT, CLOUD_QUESTION_PAPER_TITLE } from '../data/cloud_material';

interface QuizInterfaceProps {
  embeddedResource?: 'ai' | 'cloud';
}

const QuizInterface: React.FC<QuizInterfaceProps> = ({ embeddedResource }) => {
  const [mode, setMode] = useState<'topic' | 'bank'>('topic');
  const [topic, setTopic] = useState('');
  const [selectedResource, setSelectedResource] = useState<'ai' | 'cloud'>('ai');
  const [selectedUnit, setSelectedUnit] = useState('Full Syllabus');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [quizState, setQuizState] = useState<QuizState | null>(null);

  // Effect to handle embedded resource prop
  useEffect(() => {
    if (embeddedResource) {
      setMode('bank');
      setSelectedResource(embeddedResource);
    }
  }, [embeddedResource]);

  const startQuiz = async () => {
    setIsLoading(true);
    setError('');
    setQuizState(null);

    try {
      let questions: QuizQuestion[] = [];
      
      if (mode === 'topic') {
         if (!topic.trim()) return;
         questions = await generateQuizQuestions(topic, 'Intermediate');
      } else {
         // Bank mode
         const text = selectedResource === 'ai' ? AI_QUESTION_PAPER_TEXT : CLOUD_QUESTION_PAPER_TEXT;
         questions = await generateQuizFromContext(text, selectedUnit);
      }

      setQuizState({
        questions,
        userAnswers: {},
        isSubmitted: false,
        score: 0
      });
    } catch (err) {
      setError('Failed to generate quiz. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptionSelect = (qIndex: number, option: string) => {
    if (!quizState || quizState.isSubmitted) return;
    
    setQuizState(prev => {
        if (!prev) return null;
        return {
            ...prev,
            userAnswers: { ...prev.userAnswers, [qIndex]: option }
        };
    });
  };

  const submitQuiz = () => {
    if (!quizState) return;
    
    let score = 0;
    quizState.questions.forEach((q, idx) => {
        if (quizState.userAnswers[idx] === q.correctAnswer) {
            score++;
        }
    });

    setQuizState({
        ...quizState,
        isSubmitted: true,
        score
    });
  };

  const resetQuiz = () => {
    setQuizState(null);
  };

  if (!quizState) {
    return (
      <div className={`flex flex-col items-center justify-center h-full p-6 text-center animate-fadeIn ${embeddedResource ? '' : ''}`}>
        <div className={`bg-slate-800/50 p-8 rounded-2xl border border-slate-700 w-full shadow-2xl ${embeddedResource ? 'max-w-xl' : 'max-w-lg'}`}>
            <div className="bg-emerald-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <BrainCircuit className="w-8 h-8 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
                {embeddedResource ? 'Practice Quiz' : 'Knowledge Check'}
            </h2>
            <p className="text-slate-400 mb-8">
                {embeddedResource 
                    ? `Test your knowledge on ${embeddedResource === 'ai' ? 'Artificial Intelligence' : 'Cloud Computing'}` 
                    : 'Test your understanding with AI-generated quizzes.'}
            </p>
            
            {/* Mode Switcher - Only show if not embedded */}
            {!embeddedResource && (
                <div className="flex p-1 bg-slate-900 rounded-xl mb-8 border border-slate-700">
                    <button 
                        onClick={() => setMode('topic')}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'topic' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                        Topic Generator
                    </button>
                    <button 
                        onClick={() => setMode('bank')}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'bank' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                        Question Banks
                    </button>
                </div>
            )}

            <div className="space-y-4">
                {mode === 'topic' ? (
                    <input
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Enter a topic (e.g., Photosynthesis, WW2)..."
                        className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all"
                        onKeyDown={(e) => e.key === 'Enter' && startQuiz()}
                    />
                ) : (
                    <div className="space-y-4">
                        {/* Resource Selector - Only show if not embedded */}
                        {!embeddedResource && (
                            <div className="flex gap-2 mb-2">
                                <button
                                    onClick={() => setSelectedResource('ai')}
                                    className={`flex-1 p-3 rounded-xl border text-sm font-medium transition-all ${selectedResource === 'ai' ? 'bg-emerald-900/30 border-emerald-500 text-emerald-400' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'}`}
                                >
                                    Artificial Intelligence
                                </button>
                                <button
                                    onClick={() => setSelectedResource('cloud')}
                                    className={`flex-1 p-3 rounded-xl border text-sm font-medium transition-all ${selectedResource === 'cloud' ? 'bg-emerald-900/30 border-emerald-500 text-emerald-400' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'}`}
                                >
                                    Cloud Computing
                                </button>
                            </div>
                        )}

                        <div className="p-4 bg-slate-900 border border-slate-700 rounded-xl text-left">
                            <div className="flex items-center gap-3 mb-2">
                                <FileText className="w-5 h-5 text-indigo-400" />
                                <span className="font-semibold text-white">Selected Resource:</span>
                            </div>
                            <p className="text-slate-300 text-sm pl-8">
                                {selectedResource === 'ai' ? AI_QUESTION_PAPER_TITLE : CLOUD_QUESTION_PAPER_TITLE}
                            </p>
                        </div>
                        
                        <div className="text-left">
                            <label className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2 block ml-1">Select Chapter / Unit</label>
                            <select 
                                value={selectedUnit}
                                onChange={(e) => setSelectedUnit(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all appearance-none"
                            >
                                <option value="Full Syllabus">Full Syllabus (Random)</option>
                                <option value="Unit 1">Unit 1</option>
                                <option value="Unit 2">Unit 2</option>
                                <option value="Unit 3">Unit 3</option>
                                <option value="Unit 4">Unit 4</option>
                                <option value="Unit 5">Unit 5</option>
                            </select>
                        </div>
                    </div>
                )}

                <button
                onClick={startQuiz}
                disabled={(mode === 'topic' && !topic.trim()) || isLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                {isLoading ? (
                    <>
                    <RefreshCw className="w-5 h-5 animate-spin" /> Generating...
                    </>
                ) : (
                    'Start Quiz'
                )}
                </button>
                {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-slate-900 overflow-y-auto">
      <div className="p-6 max-w-3xl mx-auto w-full pb-20">
        <div className="flex items-center justify-between mb-8">
            <div>
                <h2 className="text-2xl font-bold text-white capitalize">
                    {mode === 'topic' ? `${topic} Quiz` : 'Question Bank Quiz'}
                </h2>
                <p className="text-slate-400 text-sm">
                    {mode === 'topic' ? 'AI Generated Questions' : `${selectedResource === 'ai' ? AI_QUESTION_PAPER_TITLE : CLOUD_QUESTION_PAPER_TITLE} • ${selectedUnit}`}
                </p>
            </div>
            <button onClick={resetQuiz} className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1">
                <RefreshCw className="w-4 h-4" /> New Quiz
            </button>
        </div>

        {quizState.isSubmitted && (
            <div className="mb-8 p-6 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-between animate-fadeIn">
                <div>
                    <h3 className="text-lg font-medium text-slate-200">Result</h3>
                    <p className={`text-3xl font-bold ${quizState.score >= 3 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {quizState.score} / {quizState.questions.length}
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-slate-400 text-sm mb-1">Percentage</p>
                    <p className="text-xl font-semibold text-white">
                        {Math.round((quizState.score / quizState.questions.length) * 100)}%
                    </p>
                </div>
            </div>
        )}

        <div className="space-y-8">
            {quizState.questions.map((q, idx) => {
                const isCorrect = quizState.userAnswers[idx] === q.correctAnswer;
                const userAnswer = quizState.userAnswers[idx];

                return (
                    <div key={idx} className="bg-slate-800/40 rounded-xl p-6 border border-slate-700/50">
                        <h3 className="text-lg font-medium text-white mb-4">
                            <span className="text-slate-500 mr-2">{idx + 1}.</span>
                            {q.question}
                        </h3>
                        
                        <div className="space-y-2">
                            {q.options.map((opt) => {
                                let btnClass = "w-full text-left p-3 rounded-lg border transition-all ";
                                
                                if (quizState.isSubmitted) {
                                    if (opt === q.correctAnswer) {
                                        btnClass += "bg-emerald-900/30 border-emerald-500/50 text-emerald-300";
                                    } else if (opt === userAnswer && opt !== q.correctAnswer) {
                                        btnClass += "bg-red-900/30 border-red-500/50 text-red-300";
                                    } else {
                                        btnClass += "bg-slate-900/50 border-slate-700 text-slate-500 opacity-50";
                                    }
                                } else {
                                    if (userAnswer === opt) {
                                        btnClass += "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20";
                                    } else {
                                        btnClass += "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-600";
                                    }
                                }

                                return (
                                    <button
                                        key={opt}
                                        onClick={() => handleOptionSelect(idx, opt)}
                                        disabled={quizState.isSubmitted}
                                        className={btnClass}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span>{opt}</span>
                                            {quizState.isSubmitted && opt === q.correctAnswer && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                                            {quizState.isSubmitted && opt === userAnswer && opt !== q.correctAnswer && <XCircle className="w-5 h-5 text-red-400" />}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {quizState.isSubmitted && (
                            <div className="mt-4 p-3 bg-indigo-900/20 border border-indigo-500/20 rounded-lg">
                                <p className="text-sm text-indigo-300">
                                    <span className="font-semibold">Explanation:</span> {q.explanation}
                                </p>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>

        {!quizState.isSubmitted && (
            <div className="mt-8 flex justify-end">
                <button
                    onClick={submitQuiz}
                    disabled={Object.keys(quizState.userAnswers).length !== quizState.questions.length}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 px-8 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-emerald-900/20"
                >
                    Submit Answers
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default QuizInterface;