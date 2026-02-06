
import React, { useState } from 'react';
import { UNIVERSITIES } from '../../constants';
import { University } from '../../types';

interface Props {
  onSelect: (uni: University) => void;
}

export const CollegeSelector: React.FC<Props> = ({ onSelect }) => {
  const [search, setSearch] = useState('');

  const filtered = UNIVERSITIES.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full max-w-5xl animate-fadeIn px-4">
      <div className="mb-12 text-center">
        <h1 className="text-6xl md:text-8xl font-serif text-ivory mb-4 tracking-tighter">Campus Hub</h1>
        <p className="text-slate-500 uppercase tracking-[0.3em] text-xs font-semibold">Select Your Institution</p>
      </div>

      <div className="relative mb-12 max-w-2xl mx-auto">
        <input 
          type="text"
          placeholder="SEARCH INSTITUTION..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-black border-b border-white/20 px-4 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:border-white transition-all text-center tracking-widest uppercase"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 h-[55vh] overflow-y-auto pr-2 custom-scrollbar">
        {filtered.map((uni) => (
          <button
            key={uni.id}
            onClick={() => onSelect(uni)}
            className="flex flex-col items-center p-8 bg-black hover:bg-[#080808] border border-white/5 hover:border-white/20 rounded-none transition-all group text-center space-y-4"
          >
            <div className="w-20 h-20 overflow-hidden border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-500">
               <img src={uni.logo} alt={uni.name} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform" />
            </div>
            <div>
              <h3 className="text-ivory font-serif text-xl leading-tight">{uni.name}</h3>
              <p className="text-slate-600 text-[10px] uppercase tracking-widest mt-2">{uni.location}</p>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-24 text-center text-slate-700 font-serif text-3xl italic">
            No institutions matching your query.
          </div>
        )}
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-slate-600 text-xs tracking-widest uppercase">
          Missing your college? <button className="text-white hover:underline underline-offset-4">REQUEST ACCESS</button>
        </p>
      </div>
    </div>
  );
};
