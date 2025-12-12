import React, { useState } from 'react';
import { generateCourseSyllabus } from '../services/gemini';
import { CourseModule } from '../types';
import { Library, RefreshCw, BookOpen, CheckCircle, ChevronRight } from './Icons';

const CoursesInterface: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [syllabus, setSyllabus] = useState<CourseModule[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setError('');
    setSyllabus([]);

    try {
      const data = await generateCourseSyllabus(topic);
      setSyllabus(data);
    } catch (err) {
      setError('Failed to generate course. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 overflow-y-auto">
      <div className="p-6 max-w-4xl mx-auto w-full pb-20">
        
        {/* Header / Input */}
        <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-pink-500/10 rounded-xl">
                    <Library className="w-8 h-8 text-pink-400" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">AI Course Generator</h2>
                    <p className="text-slate-400">Create a structured study plan for any subject in seconds.</p>
                </div>
            </div>

            <div className="flex gap-2">
                <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Enter a subject (e.g., Astrophysics, Python Programming)..."
                    className="flex-1 bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500 outline-none transition-all"
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
                <button
                    onClick={handleGenerate}
                    disabled={!topic.trim() || isLoading}
                    className="bg-pink-600 hover:bg-pink-500 text-white font-medium px-6 py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
                >
                    {isLoading ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Generate Plan'}
                </button>
            </div>
            {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
        </div>

        {/* Results */}
        {syllabus.length > 0 && (
            <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <h3 className="text-xl font-semibold text-white">Syllabus for: <span className="text-pink-400 capitalize">{topic}</span></h3>
                    <span className="text-slate-500 text-sm">{syllabus.length} Weeks</span>
                </div>

                <div className="grid gap-6">
                    {syllabus.map((module) => (
                        <div key={module.week} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:border-pink-500/30 transition-colors">
                            <div className="bg-slate-800/50 p-4 border-b border-slate-700 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="bg-pink-500/10 text-pink-400 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                                        Week {module.week}
                                    </span>
                                    <h4 className="font-semibold text-white text-lg">{module.title}</h4>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-slate-300 mb-6 leading-relaxed">{module.description}</p>
                                
                                <h5 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <BookOpen className="w-4 h-4" /> Key Topics
                                </h5>
                                <ul className="grid sm:grid-cols-2 gap-3">
                                    {module.topics.map((t, i) => (
                                        <li key={i} className="flex items-start gap-2 text-slate-300 text-sm bg-slate-900/50 p-2 rounded-lg">
                                            <ChevronRight className="w-4 h-4 text-pink-500 mt-0.5 shrink-0" />
                                            {t}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="bg-gradient-to-r from-indigo-900/30 to-pink-900/30 rounded-xl p-6 border border-indigo-500/20 text-center mt-8">
                    <p className="text-slate-300 mb-4">Ready to start learning this material?</p>
                    <p className="text-sm text-slate-500">Go to the AI Tutor and ask about "Week 1 of my {topic} course".</p>
                </div>
            </div>
        )}
        
        {!isLoading && syllabus.length === 0 && !error && (
             <div className="text-center py-20 opacity-50">
                <BookOpen className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Enter a topic above to generate your custom syllabus.</p>
             </div>
        )}
      </div>
    </div>
  );
};

export default CoursesInterface;