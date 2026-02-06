
import React, { useState } from 'react';
import { MOCK_COURSES, MOCK_ASSIGNMENTS, MOCK_RESULTS } from '../../constants';
import { User } from '../../types';
import { generateStudyPlan } from '../../services/geminiService';

interface Props {
  user: User;
}

type CockpitTab = 'RECORDS' | 'WORKLOAD' | 'INTELLIGENCE';

export const Cockpit: React.FC<Props> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<CockpitTab>('RECORDS');
  const [isPlanning, setIsPlanning] = useState(false);
  const [aiPlan, setAiPlan] = useState<string | null>(null);

  const handleGeneratePlan = async () => {
    setIsPlanning(true);
    const subjects = MOCK_COURSES.map(c => c.name);
    const plan = await generateStudyPlan(subjects, "Final Exams Preparation");
    setAiPlan(plan);
    setIsPlanning(false);
  };

  return (
    <div className="animate-fadeIn py-10 max-w-6xl mx-auto">
      <div className="mb-12 border-b border-white/10 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-6xl font-serif text-white tracking-tighter italic">Cockpit.</h1>
          <p className="text-slate-600 uppercase tracking-[0.4em] text-[10px] font-bold mt-4">Command Center for Academic Excellence</p>
        </div>
        
        <div className="flex space-x-2">
          {['RECORDS', 'WORKLOAD', 'INTELLIGENCE'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border ${
                activeTab === tab ? 'bg-white text-black border-white' : 'border-white/10 text-slate-500 hover:border-white/30'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Panel */}
        <div className="lg:col-span-8">
          {activeTab === 'RECORDS' && (
            <div className="animate-fadeIn space-y-12">
              <section>
                <h2 className="text-4xl font-serif text-white italic mb-10">Historical Dossier</h2>
                <div className="grid grid-cols-1 gap-6">
                  {MOCK_RESULTS.map(res => (
                    <div key={res.semester} className="p-8 border border-white/5 bg-[#050505] hover:border-white/20 transition-all">
                      <div className="flex justify-between items-baseline mb-8">
                        <div>
                           <p className="text-slate-600 text-[9px] font-bold uppercase tracking-[0.4em] mb-1">TERM 0{res.semester}</p>
                           <h3 className="text-3xl font-serif text-white">Semester Academic Summary</h3>
                        </div>
                        <div className="text-right">
                          <p className="text-4xl font-serif text-ivory italic">{res.sgpa}</p>
                          <p className="text-slate-700 text-[9px] font-bold uppercase tracking-widest">SGPA</p>
                        </div>
                      </div>
                      <div className="space-y-4 border-t border-white/5 pt-6">
                        {res.grades.map((g, idx) => (
                          <div key={idx} className="flex justify-between items-center group">
                            <span className="text-[11px] text-slate-400 uppercase tracking-widest group-hover:text-white transition-colors">{g.subject}</span>
                            <div className="flex-1 border-b border-white/5 border-dotted mx-4 h-px"></div>
                            <span className="text-lg font-serif text-white italic">{g.grade}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-xs font-bold text-slate-600 uppercase tracking-[0.5em] mb-8">Institutional Standing</h2>
                <div className="p-10 border-2 border-white/5 bg-black flex flex-col md:flex-row justify-around items-center text-center gap-12">
                   <div>
                     <p className="text-5xl font-serif text-ivory mb-2">{user.gpa}</p>
                     <p className="text-slate-600 text-[9px] font-bold uppercase tracking-widest">CUMULATIVE GPA</p>
                   </div>
                   <div className="w-px h-12 bg-white/10 hidden md:block"></div>
                   <div>
                     <p className="text-5xl font-serif text-ivory mb-2">34</p>
                     <p className="text-slate-600 text-[9px] font-bold uppercase tracking-widest">TOTAL CREDITS</p>
                   </div>
                   <div className="w-px h-12 bg-white/10 hidden md:block"></div>
                   <div>
                     <p className="text-5xl font-serif text-ivory mb-2">91%</p>
                     <p className="text-slate-600 text-[9px] font-bold uppercase tracking-widest">AVG ATTENDANCE</p>
                   </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'WORKLOAD' && (
            <div className="animate-fadeIn space-y-12">
               <h2 className="text-4xl font-serif text-white italic mb-10">Operational Tasks</h2>
               <div className="space-y-4">
                 {MOCK_ASSIGNMENTS.map(item => (
                   <div key={item.id} className="p-8 border border-white/5 bg-[#030303] flex items-center justify-between group">
                     <div>
                       <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest block mb-2">
                         {MOCK_COURSES.find(c => c.id === item.courseId)?.code} • {item.dueDate}
                       </span>
                       <h4 className="text-2xl font-serif text-white group-hover:italic transition-all">{item.title}</h4>
                     </div>
                     <div className="text-right">
                       <span className={`text-[9px] font-bold uppercase tracking-widest border px-4 py-2 rounded-none ${
                         item.status === 'Pending' ? 'border-amber-900 text-amber-600' : 'border-white/20 text-slate-400'
                       }`}>
                         {item.status}
                       </span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          )}

          {activeTab === 'INTELLIGENCE' && (
            <div className="animate-fadeIn space-y-12">
               <div className="flex justify-between items-end mb-10">
                 <h2 className="text-4xl font-serif text-white italic">Synthetic Mentorship</h2>
                 <button 
                  onClick={handleGeneratePlan}
                  disabled={isPlanning}
                  className="bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] px-8 py-3 hover:bg-ivory transition-all disabled:opacity-30"
                 >
                   {isPlanning ? 'SYNTHESIZING...' : 'ACTIVATE AI PLANNER'}
                 </button>
               </div>
               
               <div className="bg-[#030303] border border-white/10 p-12 min-h-[400px]">
                 {aiPlan ? (
                   <div className="animate-fadeIn prose prose-invert max-w-none">
                     <p className="text-slate-500 text-[9px] uppercase tracking-[0.5em] mb-12">Transmission Decrypted ——</p>
                     <div className="whitespace-pre-wrap font-serif text-xl italic text-ivory leading-relaxed">
                       {aiPlan}
                     </div>
                   </div>
                 ) : (
                   <div className="flex flex-col items-center justify-center h-[300px] text-center opacity-30 grayscale">
                      <p className="text-slate-300 font-serif text-2xl mb-4 italic">Waiting for Intelligence Initiation.</p>
                      <p className="text-[9px] text-slate-600 uppercase tracking-widest">Connect to the Gemini core for custom exam strategies</p>
                   </div>
                 )}
               </div>
            </div>
          )}
        </div>

        {/* Sidebar Panel */}
        <div className="lg:col-span-4 space-y-12">
          <section>
            <h2 className="text-xs font-bold text-white uppercase tracking-[0.5em] mb-8">Live Roster</h2>
            <div className="space-y-4">
              {MOCK_COURSES.map(course => (
                <div key={course.id} className="p-6 border border-white/5 hover:bg-[#050505] transition-all">
                   <div className="flex justify-between items-start mb-4">
                     <span className="text-ivory font-serif text-xl italic">{course.code}</span>
                     <span className="text-[9px] font-bold text-slate-700 uppercase tracking-tighter bg-white/5 px-2 py-0.5">{course.attendance}</span>
                   </div>
                   <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-2">{course.name}</h4>
                   <p className="text-[9px] text-slate-600 uppercase tracking-widest italic">{course.schedule}</p>
                   <div className="mt-6 h-px w-full bg-white/5 relative">
                      <div className="absolute top-0 left-0 h-full bg-white transition-all duration-1000" style={{ width: `${course.progress}%` }}></div>
                   </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white/5 p-8 border border-white/10">
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.4em] mb-6 italic">Advisor Notes</h3>
            <div className="space-y-8">
               <div className="group">
                 <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mb-2">Dean's List Status</p>
                 <p className="text-xs text-slate-300 italic group-hover:text-white transition-colors">You are within the top 5% of the Physics cohort. Maintain current GPA to secure Honors distinction.</p>
               </div>
               <div className="group">
                 <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mb-2">Research Credits</p>
                 <p className="text-xs text-slate-300 italic group-hover:text-white transition-colors">Opportunity for Quantum Lab assistantship opening in Spring. Application deadline: Nov 15.</p>
               </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
