import React, { useState } from 'react';
import { ThumbsUp, Star, Send } from './Icons';

const FeedbackInterface: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
        setSubmitted(true);
    }, 800);
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-900 p-6 flex items-center justify-center">
      <div className="max-w-lg w-full bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-2xl">
        
        {!submitted ? (
            <>
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ThumbsUp className="w-8 h-8 text-amber-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">We value your opinion</h2>
                    <p className="text-slate-400 mt-2">How was your experience with Acadify?</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                onClick={() => setRating(star)}
                                className={`p-2 transition-transform hover:scale-110 focus:outline-none ${rating >= star ? 'text-amber-400' : 'text-slate-600'}`}
                            >
                                <Star className="w-8 h-8 fill-current" />
                            </button>
                        ))}
                    </div>

                    <div>
                        <textarea
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            placeholder="Tell us what you liked or how we can improve..."
                            className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-all h-32 resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={rating === 0}
                        className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        Submit Feedback
                    </button>
                </form>
            </>
        ) : (
            <div className="text-center py-8 animate-fadeIn">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-white mb-2">Thank You!</h2>
                <p className="text-slate-400">Your feedback helps us build a better learning platform.</p>
                <button 
                    onClick={() => { setSubmitted(false); setRating(0); setFeedback(''); }}
                    className="mt-8 text-amber-400 hover:text-amber-300 text-sm font-medium"
                >
                    Submit another response
                </button>
            </div>
        )}

      </div>
    </div>
  );
};

export default FeedbackInterface;