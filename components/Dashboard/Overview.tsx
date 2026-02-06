
import React from 'react';
import { MOCK_COURSES, MOCK_ASSIGNMENTS } from '../../constants';
import { User } from '../../types';

interface Props {
  user: User;
}

export const Overview: React.FC<Props> = ({ user }) => {
  const stats = [
    { label: 'PERFORMANCE', value: user.gpa.toString(), icon: '•' },
    { label: 'CREDITS', value: '14', icon: '•' },
    { label: 'QUEUED', value: MOCK_ASSIGNMENTS.filter(a => a.status === 'Pending').length.toString(), icon: '•' },
    { label: 'ENROLLED', value: MOCK_COURSES.length.toString(), icon: '•' },
  ];

  return (
    <div className="animate-fadeIn max-w-6xl mx-auto py-4 md:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
        <div>
          <h1 className="text-5xl md:text-7xl font-serif text-ivory tracking-tighter leading-none mb-4">
            The Desk of <span className="italic">{user.name.split(' ')[0]}</span>
          </h1>
          <p className="text-slate-500 uppercase tracking-[0.4em] text-[9px] md:text-[10px] font-bold">University Records • {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        </div>
        <div className="text-left md:text-right border-l md:border-l-0 md:border-r border-white/10 pl-6 md:pl-0 md:pr-6">
          <p className="text-xl md:text-2xl font-serif text-white italic">{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</p>
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{new Date().toLocaleDateString('en-US', { day: '2-digit', month: '2-digit' })}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-white/10 mb-12 md:mb-20">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 md:p-10 border-b lg:border-b-0 border-r last:border-r-0 border-white/10 hover:bg-[#050505] transition-colors group">
            <p className="text-slate-600 text-[8px] md:text-[9px] font-bold uppercase tracking-[0.3em] mb-4 group-hover:text-white transition-colors">{stat.label}</p>
            <p className="text-3xl md:text-5xl font-serif text-white leading-none">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12 md:space-y-20">
          {/* Schedule Section */}
          <section>
            <div className="flex items-baseline space-x-4 mb-8 md:mb-10">
              <h2 className="text-3xl md:text-4xl font-serif text-white italic">Timeline</h2>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>
            <div className="space-y-6">
              {MOCK_COURSES.slice(0, 3).map((course, idx) => (
                <div key={course.id} className="relative group p-6 md:p-8 bg-black border border-white/5 hover:border-white/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="hidden sm:block absolute -left-4 top-1/2 -translate-y-1/2 text-white/5 text-4xl md:text-6xl font-serif select-none group-hover:text-white/10 transition-colors">0{idx + 1}</span>
                  <div className="sm:pl-6">
                    <h4 className="text-xl font-serif text-ivory mb-1 tracking-tight">{course.name}</h4>
                    <p className="text-slate-600 text-[10px] uppercase tracking-widest">{course.instructor} — {course.location}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-lg font-serif italic text-white">{course.schedule.split(' ')[1]} {course.schedule.split(' ')[2]}</p>
                    <p className="text-[9px] font-bold text-slate-700 uppercase tracking-widest mt-1">Status: Active</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Records/Assignments */}
          <section>
            <div className="flex items-baseline space-x-4 mb-8 md:mb-10">
              <h2 className="text-3xl md:text-4xl font-serif text-white italic">Records</h2>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="border-b border-white/10 text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                    <th className="pb-6">ITEM</th>
                    <th className="pb-6">DEPARTMENT</th>
                    <th className="pb-6">DEADLINE</th>
                    <th className="pb-6 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {MOCK_ASSIGNMENTS.map((item) => (
                    <tr key={item.id} className="group hover:bg-[#050505] transition-colors">
                      <td className="py-6 font-serif text-lg text-ivory">{item.title}</td>
                      <td className="py-6 text-slate-500 text-[10px] uppercase tracking-widest">
                        {MOCK_COURSES.find(c => c.id === item.courseId)?.code}
                      </td>
                      <td className="py-6 text-slate-500 text-[10px] uppercase tracking-widest font-mono">{item.dueDate}</td>
                      <td className="py-6 text-right">
                        <span className={`text-[9px] font-bold uppercase tracking-widest border px-3 py-1 rounded-full ${
                          item.status === 'Pending' ? 'border-amber-900/50 text-amber-600' : 
                          item.status === 'Submitted' ? 'border-white/20 text-white' : 'border-white/50 text-white font-black'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-12 md:space-y-16">
          {/* Collage Imagery/Quick Access */}
          <section className="relative">
             <div className="bg-white/5 p-6 md:p-8 border border-white/10 space-y-8">
               <h3 className="text-xl font-serif italic text-white mb-6">Manifest</h3>
               <div className="grid grid-cols-1 gap-4">
                 {['Library Archives', 'Digital Portal', 'Research Labs', 'Campus Logistics'].map(link => (
                   <button key={link} className="w-full text-left py-3 border-b border-white/5 hover:border-white text-slate-500 hover:text-white transition-all text-[11px] font-bold uppercase tracking-[0.2em]">
                     {link}
                   </button>
                 ))}
               </div>
             </div>
          </section>

          {/* Bulletin/News with "Taped" Look */}
          <section className="relative pt-8">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-white/10 rotate-1 shadow-sm"></div>
            <div className="bg-[#0c0c0c] p-6 md:p-8 border border-white/5 shadow-2xl">
              <h2 className="text-2xl font-serif text-white mb-8 border-b border-white/5 pb-4">Bulletin</h2>
              <div className="space-y-10">
                {[
                  { title: 'Homecoming Ball', tag: 'SOCIAL', date: '2h ago' },
                  { title: 'Probation Hearings', tag: 'ADMIN', date: '5h ago' },
                  { title: 'Neural Symposium', tag: 'EVENT', date: '1d ago' },
                ].map((news, i) => (
                  <div key={i} className="group cursor-pointer">
                    <span className="text-[9px] font-bold uppercase text-slate-600 tracking-[0.2em] block mb-2">{news.tag} — {news.date}</span>
                    <p className="font-serif text-lg text-ivory group-hover:italic transition-all duration-300">{news.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
