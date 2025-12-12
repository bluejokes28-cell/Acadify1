import React, { useState } from 'react';
import { BookOpen, CheckCircle, BrainCircuit } from './Icons';
import QuizInterface from './QuizInterface';

interface ResourceViewerProps {
  title: string;
  content: string;
  resourceType: 'ai' | 'cloud';
}

const ResourceViewer: React.FC<ResourceViewerProps> = ({ title, content, resourceType }) => {
  const [view, setView] = useState<'study' | 'quiz'>('study');

  // Simple parsing logic to structure the raw text content
  // Tries to find lines starting with number. or Answer:
  const parseContent = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    
    let currentBlock: React.ReactNode[] = [];
    let blockId = 0;

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      if (trimmed.startsWith('Unit ')) {
         if (currentBlock.length > 0) {
             elements.push(<div key={blockId++} className="mb-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700">{currentBlock}</div>);
             currentBlock = [];
         }
         elements.push(<h3 key={`unit-${idx}`} className="text-xl font-bold text-indigo-400 mt-8 mb-4 border-b border-indigo-500/30 pb-2">{trimmed}</h3>);
      } else if (trimmed.match(/^\d+\./)) {
         // New Question
         if (currentBlock.length > 0) {
             elements.push(<div key={blockId++} className="mb-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700">{currentBlock}</div>);
             currentBlock = [];
         }
         currentBlock.push(<p key={idx} className="font-semibold text-white mb-2">{trimmed}</p>);
      } else if (trimmed.startsWith('Answer:')) {
         currentBlock.push(
            <div key={idx} className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-emerald-900/30 border border-emerald-500/30 rounded-lg text-emerald-300 text-sm font-medium">
                <CheckCircle className="w-4 h-4" />
                {trimmed}
            </div>
         );
      } else if (trimmed.match(/^[a-z]\)/)) {
         currentBlock.push(<p key={idx} className="text-slate-400 ml-4 text-sm">{trimmed}</p>);
      } else {
         // Part headers or description text
         if (trimmed.startsWith('Part ')) {
             if (currentBlock.length > 0) {
                 elements.push(<div key={blockId++} className="mb-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700">{currentBlock}</div>);
                 currentBlock = [];
             }
             elements.push(<h4 key={`part-${idx}`} className="text-lg font-semibold text-slate-200 mt-6 mb-3">{trimmed}</h4>);
         } else {
             currentBlock.push(<p key={idx} className="text-slate-300 text-sm my-1">{trimmed}</p>);
         }
      }
    });
    
    if (currentBlock.length > 0) {
        elements.push(<div key={blockId++} className="mb-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700">{currentBlock}</div>);
    }

    return elements;
  };

  if (view === 'quiz') {
      return (
          <div className="h-full flex flex-col">
              <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Quiz Mode: {title}</h2>
                  <button 
                    onClick={() => setView('study')}
                    className="text-sm text-slate-400 hover:text-white underline"
                  >
                    Back to Study Material
                  </button>
              </div>
              <div className="flex-1 overflow-hidden">
                  <QuizInterface embeddedResource={resourceType} />
              </div>
          </div>
      );
  }

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* Header */}
      <div className="p-6 border-b border-slate-800 bg-slate-900/95 backdrop-blur sticky top-0 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-indigo-400" />
                {title}
            </h2>
            <p className="text-slate-400 text-sm">Study Material & Question Bank</p>
        </div>
        <button 
            onClick={() => setView('quiz')}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-900/20"
        >
            <BrainCircuit className="w-5 h-5" />
            Take Practice Quiz
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 max-w-4xl mx-auto w-full pb-20">
        <div className="space-y-2">
            {parseContent(content)}
        </div>
      </div>
    </div>
  );
};

export default ResourceViewer;