
import React, { useState } from 'react';
import { MOCK_EMAILS } from '../../constants';
import { Email } from '../../types';
import { summarizeEmail } from '../../services/geminiService';

export const AIMail: React.FC = () => {
  const [emails, setEmails] = useState<Email[]>(MOCK_EMAILS);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [summarizing, setSummarizing] = useState(false);

  const handleSummarize = async (email: Email) => {
    if (email.aiSummary) return;
    setSummarizing(true);
    const result = await summarizeEmail(email.content);
    const updatedEmails = emails.map(e => 
      e.id === email.id ? { ...e, aiSummary: result.summary, actionItems: result.actionItems, priority: result.priority } : e
    );
    setEmails(updatedEmails);
    setSelectedEmail({ ...email, aiSummary: result.summary, actionItems: result.actionItems, priority: result.priority });
    setSummarizing(false);
  };

  return (
    <div className="animate-fadeIn h-full flex flex-col py-10">
      <div className="mb-12 border-b border-white/10 pb-10">
        <h1 className="text-6xl font-serif text-white tracking-tighter italic">Correspondence.</h1>
        <p className="text-slate-600 uppercase tracking-[0.4em] text-[10px] font-bold mt-4">AI Analysis Engine Powered by Gemini</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 min-h-0 overflow-hidden">
        {/* Email List */}
        <div className="lg:col-span-4 space-y-4 overflow-y-auto pr-4 custom-scrollbar">
          {emails.map((email) => (
            <button
              key={email.id}
              onClick={() => setSelectedEmail(email)}
              className={`w-full text-left p-8 transition-all border ${
                selectedEmail?.id === email.id 
                  ? 'bg-white text-black border-white' 
                  : 'bg-black text-white border-white/10 hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[9px] font-bold uppercase tracking-widest ${selectedEmail?.id === email.id ? 'text-black' : 'text-slate-500'}`}>
                  {email.priority || 'UNPROCESSED'}
                </span>
                <span className="text-[9px] font-mono opacity-50">{new Date(email.date).toLocaleDateString()}</span>
              </div>
              <h4 className="font-serif text-xl leading-tight mb-2 italic">{email.subject}</h4>
              <p className={`text-[10px] uppercase tracking-widest opacity-60`}>From: {email.from}</p>
            </button>
          ))}
        </div>

        {/* Email View */}
        <div className="lg:col-span-8 bg-[#030303] border border-white/10 overflow-y-auto custom-scrollbar relative">
          {selectedEmail ? (
            <div className="p-12">
              <div className="mb-12 border-b border-white/5 pb-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <h2 className="text-4xl font-serif text-white">{selectedEmail.subject}</h2>
                  <button 
                    disabled={summarizing || !!selectedEmail.aiSummary}
                    onClick={() => handleSummarize(selectedEmail)}
                    className="whitespace-nowrap bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] px-6 py-3 hover:bg-ivory hover:scale-105 transition-all disabled:opacity-30"
                  >
                    {summarizing ? 'ANALYZING...' : selectedEmail.aiSummary ? 'ANALYSIS COMPLETE' : 'INITIATE AI SUMMARY'}
                  </button>
                </div>
                <div className="flex items-center space-x-6 text-[10px] text-slate-500 font-bold tracking-widest uppercase">
                  <span>SENDER: {selectedEmail.from}</span>
                  <span>TIMESTAMP: {new Date(selectedEmail.date).toLocaleString()}</span>
                </div>
              </div>

              {selectedEmail.aiSummary ? (
                <div className="animate-fadeIn space-y-16">
                  <div className="bg-white/5 border-l-4 border-white p-10">
                    <h3 className="text-xs font-bold text-white uppercase tracking-[0.4em] mb-6">Briefing</h3>
                    <p className="text-xl font-serif text-ivory leading-relaxed italic">"{selectedEmail.aiSummary}"</p>
                  </div>

                  {selectedEmail.actionItems && selectedEmail.actionItems.length > 0 && (
                    <div className="border border-white/10 p-10">
                      <h3 className="text-xs font-bold text-white uppercase tracking-[0.4em] mb-8">Protocol Actions</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {selectedEmail.actionItems.map((item, i) => (
                          <li key={i} className="flex items-start space-x-4 border-b border-white/5 pb-4 group">
                            <span className="font-serif italic text-slate-700 text-2xl leading-none">0{i+1}</span>
                            <span className="text-xs text-slate-300 uppercase tracking-widest leading-loose pt-1">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-16 border-t border-white/5 opacity-40">
                    <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.5em] mb-8">Raw Transcript Data</h4>
                    <p className="text-slate-400 text-sm whitespace-pre-wrap leading-relaxed font-mono italic">{selectedEmail.content}</p>
                  </div>
                </div>
              ) : (
                <div className="py-32 text-center max-w-xl mx-auto">
                  {summarizing ? (
                    <div className="space-y-6">
                      <div className="w-12 h-px bg-white animate-pulse mx-auto"></div>
                      <p className="text-slate-500 text-[10px] tracking-[0.5em] uppercase">Processing cryptographic content...</p>
                    </div>
                  ) : (
                    <div className="opacity-40">
                      <p className="text-slate-300 font-serif italic text-2xl mb-12 leading-relaxed">"The original message is available for manual review below. Utilize the AI core for instantaneous extraction of key intents and directives."</p>
                      <p className="text-slate-600 text-[10px] tracking-widest uppercase mb-12">—— DOCUMENT START ——</p>
                      <p className="text-slate-500 text-xs text-left italic bg-black p-10 border border-white/5 leading-loose">{selectedEmail.content}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-20 opacity-20 grayscale">
               <h3 className="text-4xl font-serif italic text-white mb-4">Awaiting Input.</h3>
               <p className="text-[10px] text-slate-500 uppercase tracking-[0.4em]">Select a dispatch from the left archive</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
