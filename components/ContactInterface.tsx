import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from './Icons';

const ContactInterface: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-900 p-6">
      <div className="max-w-5xl mx-auto h-full flex flex-col justify-center">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Info Side */}
            <div className="space-y-8">
                <div>
                    <h1 className="text-4xl font-bold text-white mb-4">Get in touch</h1>
                    <p className="text-slate-400 text-lg">Have questions about Acadify? We're here to help you on your learning journey.</p>
                </div>

                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                            <Mail className="w-6 h-6 text-indigo-400" />
                        </div>
                        <div>
                            <h3 className="text-white font-medium">Email</h3>
                            <p className="text-slate-400">acadify.edu@gmail.com</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                            <Phone className="w-6 h-6 text-emerald-400" />
                        </div>
                        <div>
                            <h3 className="text-white font-medium">Phone</h3>
                            <p className="text-slate-400">+91 9080250073 / +91 6385346417</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                            <MapPin className="w-6 h-6 text-amber-400" />
                        </div>
                        <div>
                            <h3 className="text-white font-medium">Office</h3>
                            <p className="text-slate-400">Nagercoil</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Side */}
            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
                {submitted ? (
                    <div className="text-center py-12 animate-fadeIn">
                        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-emerald-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                        <p className="text-slate-400 mb-6">Thank you for reaching out. We'll get back to you shortly.</p>
                        <button 
                            onClick={() => setSubmitted(false)}
                            className="text-indigo-400 hover:text-indigo-300 font-medium"
                        >
                            Send another message
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                            <input 
                                required
                                type="text" 
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                            <input 
                                required
                                type="email" 
                                value={formData.email}
                                onChange={e => setFormData({...formData, email: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                            <textarea 
                                required
                                rows={4}
                                value={formData.message}
                                onChange={e => setFormData({...formData, message: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all resize-none"
                                placeholder="How can we help?"
                            />
                        </div>
                        <button 
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            <Send className="w-5 h-5" /> Send Message
                        </button>
                    </form>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInterface;