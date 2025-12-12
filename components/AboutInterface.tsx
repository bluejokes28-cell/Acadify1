import React from 'react';
import { Info, Sparkles, CheckCircle } from './Icons';

const AboutInterface: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto bg-slate-900 p-6">
      <div className="max-w-3xl mx-auto space-y-12 pb-20">
        
        {/* Header */}
        <div className="text-center space-y-4 pt-10">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl mb-4">
             <Info className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-4xl font-bold text-white">About Acadify</h1>
          <p className="text-xl text-slate-400">Reinventing how you learn with Artificial Intelligence.</p>
        </div>

        {/* Mission */}
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
          <h2 className="text-2xl font-semibold text-white mb-4">Our Mission</h2>
          <p className="text-slate-300 leading-relaxed mb-6">
            Education should be accessible, personalized, and engaging. Acadify leverages cutting-edge AI models to provide instant tutoring, custom study materials, and structured learning paths for students around the globe. Whether you're preparing for an exam or learning a new hobby, Acadify is here to guide you.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span>Personalized Tutoring</span>
            </div>
             <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span>Instant Feedback</span>
            </div>
             <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span>Adaptive Quizzes</span>
            </div>
             <div className="flex items-center gap-3 text-slate-300">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span>24/7 Availability</span>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="space-y-6">
           <h2 className="text-2xl font-semibold text-white">Powered By</h2>
           <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors">
                 <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-5 h-5 text-indigo-400" />
                    <h3 className="font-semibold text-white">Google Gemini</h3>
                 </div>
                 <p className="text-slate-400 text-sm">
                    Utilizing the Gemini 2.5 Flash model for lightning-fast reasoning, content generation, and natural language understanding.
                 </p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">R</div>
                    <h3 className="font-semibold text-white">React 19</h3>
                 </div>
                 <p className="text-slate-400 text-sm">
                    Built on the latest React standards for a smooth, responsive, and interactive single-page application experience.
                 </p>
              </div>
           </div>
        </div>

        <div className="text-center border-t border-slate-800 pt-8">
            <p className="text-slate-500 text-sm">© 2025 Acadify. All rights reserved.</p>
        </div>

      </div>
    </div>
  );
};

export default AboutInterface;