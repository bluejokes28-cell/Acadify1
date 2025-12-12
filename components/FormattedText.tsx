import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

// A lightweight formatted text renderer to avoid heavy markdown libraries 
// while keeping the app strictly within the single XML block constraints for simple environments.
const FormattedText: React.FC<FormattedTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  // Split by code blocks first
  const parts = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className={`space-y-2 leading-relaxed ${className}`}>
      {parts.map((part, index) => {
        if (part.startsWith('```')) {
          const content = part.replace(/```\w*\n?/, '').replace(/```$/, '');
          return (
            <pre key={index} className="bg-slate-950 p-3 rounded-md overflow-x-auto border border-slate-800 my-2">
              <code className="text-sm font-mono text-emerald-400">{content}</code>
            </pre>
          );
        }

        // Handle paragraphs
        return part.split('\n\n').map((paragraph, pIndex) => {
           if (!paragraph.trim()) return null;
           
           // Simple bold parsing (**text**)
           const segments = paragraph.split(/(\*\*.*?\*\*)/g);
           
           return (
             <p key={`${index}-${pIndex}`} className="text-slate-300">
               {segments.map((segment, sIndex) => {
                 if (segment.startsWith('**') && segment.endsWith('**')) {
                   return <strong key={sIndex} className="text-white font-semibold">{segment.slice(2, -2)}</strong>;
                 }
                 // Handle bullet points in a basic way
                 if (segment.trim().startsWith('* ') || segment.trim().startsWith('- ')) {
                    const items = segment.split(/\n/);
                    return (
                        <ul key={sIndex} className="list-disc pl-5 space-y-1 mt-1">
                            {items.map((item, i) => {
                                const cleanItem = item.replace(/^[\*\-]\s/, '');
                                if (!cleanItem.trim()) return null;
                                return <li key={i}>{cleanItem}</li>
                            })}
                        </ul>
                    )
                 }
                 return segment;
               })}
             </p>
           );
        });
      })}
    </div>
  );
};

export default FormattedText;