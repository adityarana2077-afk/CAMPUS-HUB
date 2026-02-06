
import React, { useState } from 'react';
import { MOCK_MESS_MENU } from '../../constants';
import { Meal } from '../../types';

export const MessMenuComponent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'breakfast' | 'lunch' | 'dinner'>('lunch');
  const [filter, setFilter] = useState<'All' | 'Veg' | 'Non-Veg' | 'Vegan'>('All');

  const currentMeals = MOCK_MESS_MENU[activeTab].filter(meal => 
    filter === 'All' ? true : meal.type === filter
  );

  return (
    <div className="animate-fadeIn py-10">
      <div className="mb-12 border-b border-white/10 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-6xl font-serif text-white tracking-tighter italic">Provisions.</h1>
          <p className="text-slate-600 uppercase tracking-[0.4em] text-[10px] font-bold mt-4">The Daily Mess Manifesto</p>
        </div>
        
        <div className="flex space-x-2">
          {['breakfast', 'lunch', 'dinner'].map((tab) => (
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

      <div className="mb-10 flex items-center space-x-6 text-[9px] font-bold uppercase tracking-[0.3em]">
        <span className="text-slate-600">Filters:</span>
        {['All', 'Veg', 'Non-Veg', 'Vegan'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f as any)}
            className={`transition-colors ${filter === f ? 'text-white underline underline-offset-4' : 'text-slate-500 hover:text-slate-300'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {currentMeals.map((meal) => (
          <div key={meal.id} className="group border border-white/5 p-8 hover:bg-[#050505] transition-all relative">
            <div className="absolute top-4 right-8 flex items-baseline space-x-1">
              <span className="text-ivory font-serif text-2xl italic">{meal.rating}</span>
              <span className="text-slate-700 text-[10px] uppercase font-bold tracking-tighter">/ 5.0</span>
            </div>
            
            <div className="mb-8">
              <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 border ${
                meal.type === 'Veg' ? 'border-emerald-900/50 text-emerald-600' :
                meal.type === 'Non-Veg' ? 'border-rose-900/50 text-rose-600' : 'border-blue-900/50 text-blue-600'
              }`}>
                {meal.type}
              </span>
              <h3 className="text-3xl font-serif text-white mt-4 tracking-tight group-hover:italic transition-all">{meal.name}</h3>
              <p className="text-slate-500 italic mt-2 text-sm">{meal.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6">
              <div>
                <p className="text-slate-600 text-[9px] font-bold uppercase tracking-[0.2em] mb-1">Energy</p>
                <p className="text-ivory font-mono text-xs">{meal.calories} kcal</p>
              </div>
              <div>
                <p className="text-slate-600 text-[9px] font-bold uppercase tracking-[0.2em] mb-1">Protein</p>
                <p className="text-ivory font-mono text-xs">{meal.protein}</p>
              </div>
            </div>
          </div>
        ))}
        {currentMeals.length === 0 && (
          <div className="col-span-full py-20 text-center text-slate-700 font-serif text-2xl italic border border-dashed border-white/5">
            No items matching selected dietary preference.
          </div>
        )}
      </div>
    </div>
  );
};
