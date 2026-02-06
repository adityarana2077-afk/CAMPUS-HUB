
import React from 'react';
import { MOCK_COURSES, MOCK_ALERTS, MOCK_EVENTS, MOCK_BUSES, MOCK_LAUNDRY, MOCK_PRINT_SHOPS, MOCK_BOOKS } from '../../constants';

export const Pulse: React.FC = () => {
  return (
    <div className="animate-fadeIn py-10 max-w-6xl mx-auto">
      <div className="mb-16 border-b border-white/10 pb-10">
        <h1 className="text-6xl font-serif text-white tracking-tighter italic">Vitals.</h1>
        <p className="text-slate-600 uppercase tracking-[0.4em] text-[10px] font-bold mt-4">Real-time Campus Intelligence</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Alerts Column */}
        <div className="lg:col-span-4 space-y-12">
          <section>
            <h2 className="text-xs font-bold text-white uppercase tracking-[0.5em] mb-8 flex items-center">
              <span className="w-2 h-2 bg-red-600 rounded-full mr-3 animate-pulse"></span>
              Stark Alerts
            </h2>
            <div className="space-y-4">
              {MOCK_ALERTS.map(alert => (
                <div key={alert.id} className={`p-6 border ${
                  alert.severity === 'Critical' ? 'bg-red-950/20 border-red-900/50 text-red-200' : 'bg-black border-white/10 text-ivory'
                }`}>
                  <p className="text-[10px] font-mono opacity-50 mb-2">{new Date(alert.timestamp).toLocaleTimeString()}</p>
                  <p className="font-serif text-lg leading-tight italic">{alert.title}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold text-white uppercase tracking-[0.5em] mb-8">Utilities Dashboard</h2>
            <div className="space-y-6">
              {/* Bus Status */}
              <div className="p-6 border border-white/5 bg-black hover:border-white/20 transition-all">
                <div className="flex justify-between items-baseline mb-4">
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Transport / Buses</h3>
                  <span className="text-[8px] font-mono text-emerald-500 animate-pulse">LIVE</span>
                </div>
                <div className="space-y-3">
                  {MOCK_BUSES.map(bus => (
                    <div key={bus.id} className="flex justify-between items-center text-[10px] tracking-widest uppercase">
                      <span className="text-slate-400">{bus.route}</span>
                      <div className="text-right">
                        <p className="text-white">{bus.nextDeparture}</p>
                        <p className={`text-[8px] ${bus.status === 'Delayed' ? 'text-red-500' : 'text-slate-600'}`}>{bus.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Laundry Availability */}
              <div className="p-6 border border-white/5 bg-black hover:border-white/20 transition-all">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-4">Maintenance / Laundry</h3>
                <div className="space-y-3">
                  {MOCK_LAUNDRY.map((l, i) => (
                    <div key={i} className="text-[10px] tracking-widest uppercase">
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-400">{l.wing}</span>
                        <span className="text-white">{l.available} / {l.total} Free</span>
                      </div>
                      <p className="text-[8px] text-slate-600">Hours: {l.hours}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Print Hubs */}
              <div className="p-6 border border-white/5 bg-black hover:border-white/20 transition-all">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-4">Print / Plot Center</h3>
                <div className="space-y-3">
                  {MOCK_PRINT_SHOPS.map(shop => (
                    <div key={shop.id} className="flex justify-between items-center text-[10px] tracking-widest uppercase">
                      <div>
                        <p className="text-white">{shop.name}</p>
                        <p className="text-[8px] text-slate-600">{shop.location}</p>
                      </div>
                      <span className="text-emerald-500 text-[8px] border border-emerald-900 px-2 py-0.5">OPEN</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Book Slots */}
              <div className="p-6 border border-white/5 bg-black hover:border-white/20 transition-all">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-4">Library / Curated Picks</h3>
                <div className="space-y-3">
                  {MOCK_BOOKS.map(book => (
                    <div key={book.id} className="flex justify-between items-center text-[10px] tracking-widest uppercase">
                      <div className="max-w-[70%]">
                        <p className="text-white truncate">{book.title}</p>
                        <p className="text-[8px] text-slate-600">{book.category} • {book.author}</p>
                      </div>
                      <button className={`px-2 py-1 text-[8px] border transition-all ${
                        book.available ? 'border-white text-white hover:bg-white hover:text-black' : 'border-white/10 text-slate-700 cursor-not-allowed'
                      }`}>
                        {book.available ? 'BOOK SLOT' : 'BORROWED'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Schedule/Events Column */}
        <div className="lg:col-span-8 space-y-16">
          <section>
            <div className="flex items-baseline space-x-4 mb-10">
              <h2 className="text-4xl font-serif text-white italic">The Day Ahead</h2>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>
            <div className="space-y-8 relative">
              <div className="absolute left-[20px] top-0 bottom-0 w-px bg-white/5"></div>
              {MOCK_COURSES.map((course, i) => (
                <div key={course.id} className="relative pl-12">
                  <div className="absolute left-0 top-1.5 w-10 h-[1px] bg-white/20"></div>
                  <div className="flex items-center justify-between group">
                    <div>
                      <span className="text-slate-600 text-[10px] font-mono uppercase tracking-[0.2em] mb-1 block">{course.schedule}</span>
                      <h3 className="text-2xl font-serif text-ivory group-hover:italic transition-all">{course.name}</h3>
                      <p className="text-[10px] text-slate-600 uppercase tracking-widest mt-1">{course.code} • {course.location}</p>
                    </div>
                    <div className="h-px bg-white/5 w-12 group-hover:w-20 transition-all"></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-baseline space-x-4 mb-10">
              <h2 className="text-4xl font-serif text-white italic">Gatherings</h2>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_EVENTS.map(event => (
                <div key={event.id} className="bg-black border border-white/5 p-8 relative overflow-hidden group">
                  <div className="absolute -right-4 -bottom-4 text-white/5 text-8xl font-serif italic select-none group-hover:text-white/10 transition-colors">E</div>
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.4em] block mb-4">{event.date} @ {event.time}</span>
                  <h4 className="text-xl font-serif text-white mb-4 tracking-tight leading-none">{event.title}</h4>
                  <div className="border-t border-white/5 pt-4">
                    <p className="text-[9px] text-slate-500 uppercase tracking-widest">{event.organizer}</p>
                    <p className="text-[9px] text-ivory font-mono mt-1">{event.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
