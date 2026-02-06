
import React, { useState } from 'react';
import { MOCK_MARKETPLACE, MOCK_LOST_ITEMS, MOCK_TRAVEL_POOLS, MOCK_SHOPS } from '../../constants';

type ExchangeTab = 'MARKET' | 'LOST' | 'TRAVEL' | 'SHOPS';

export const Exchange: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ExchangeTab>('MARKET');

  return (
    <div className="animate-fadeIn py-10">
      <div className="mb-12 border-b border-white/10 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-6xl font-serif text-white tracking-tighter italic">Exchange.</h1>
          <p className="text-slate-600 uppercase tracking-[0.4em] text-[10px] font-bold mt-4">Peer-to-Peer Campus Logistics</p>
        </div>
        
        <div className="flex space-x-2">
          {['MARKET', 'LOST', 'TRAVEL', 'SHOPS'].map((tab) => (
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

      <div className="space-y-12">
        {activeTab === 'MARKET' && (
          <div className="animate-fadeIn">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-serif text-white italic">The Marketplace</h2>
              <button className="text-[10px] font-bold uppercase tracking-widest border border-white/10 px-4 py-2 hover:bg-white hover:text-black transition-all">List Item</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {MOCK_MARKETPLACE.map(item => (
                <div key={item.id} className="border border-white/5 bg-black hover:bg-[#050505] transition-all p-6 group">
                  <div className="aspect-square w-full grayscale group-hover:grayscale-0 transition-all mb-6 overflow-hidden border border-white/5">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform" />
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-serif text-ivory tracking-tight">{item.title}</h4>
                      <p className="text-[9px] text-slate-600 uppercase tracking-widest mt-1">{item.category} • {item.seller}</p>
                    </div>
                    <span className="text-2xl font-serif text-white">₹{item.price}</span>
                  </div>
                  <div className="bg-white/5 p-4 border border-dashed border-white/10">
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">AI Price Analysis</p>
                    <p className="text-xs text-ivory font-mono">Suggested: <span className="text-white font-bold">₹{item.suggestedPrice}</span> (Fair Value)</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'LOST' && (
          <div className="animate-fadeIn">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-serif text-white italic">Registry of the Misplaced</h2>
              <button className="text-[10px] font-bold uppercase tracking-widest border border-white/10 px-4 py-2 hover:bg-white hover:text-black transition-all">Report Found Item</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {MOCK_LOST_ITEMS.map(item => (
                <div key={item.id} className="flex space-x-8 border border-white/5 p-8 hover:bg-[#050505] transition-all">
                  <div className="w-32 h-32 flex-shrink-0 grayscale border border-white/10">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-2xl font-serif text-ivory leading-none">{item.name}</h4>
                      <span className={`text-[9px] font-bold uppercase border px-2 py-1 ${item.status === 'Found' ? 'border-emerald-900 text-emerald-600' : 'border-amber-900 text-amber-600'}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-600 uppercase tracking-widest">Seen at: {item.foundAt} • {item.date}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.aiLabels.map(label => (
                        <span key={label} className="text-[8px] font-mono text-slate-400 bg-white/5 px-2 py-0.5">#{label}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'TRAVEL' && (
          <div className="animate-fadeIn">
             <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-serif text-white italic">Transit Network</h2>
              <button className="text-[10px] font-bold uppercase tracking-widest border border-white/10 px-4 py-2 hover:bg-white hover:text-black transition-all">Create Pool</button>
            </div>
            <div className="space-y-6">
              {MOCK_TRAVEL_POOLS.map(pool => (
                <div key={pool.id} className="border border-white/5 p-8 hover:bg-[#050505] transition-all flex flex-col md:flex-row md:items-center justify-between gap-8 group">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-ivory text-xl font-serif">{pool.origin}</span>
                      <span className="text-slate-700">→</span>
                      <span className="text-white text-xl font-serif italic">{pool.destination}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{pool.time}</span>
                       <div className="h-1 w-1 bg-slate-800 rounded-full"></div>
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{pool.members}/{pool.seats} Occupied</span>
                       {pool.safetyVerified && (
                         <span className="text-[9px] font-bold text-white uppercase tracking-tighter bg-indigo-900/40 px-2 py-0.5 border border-indigo-900/50">Safety Verified</span>
                       )}
                    </div>
                  </div>
                  <div className="text-right flex items-center space-x-8">
                    <div>
                      <p className="text-[9px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-1">Live Split</p>
                      <p className="text-xl font-serif text-white">{pool.costSplit}</p>
                    </div>
                    <button className="bg-white text-black text-[10px] font-bold uppercase tracking-widest px-8 py-3 hover:scale-105 transition-all">Join Group</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'SHOPS' && (
          <div className="animate-fadeIn">
            <div className="mb-8">
              <h2 className="text-4xl font-serif text-white italic">Campus Directory</h2>
              <p className="text-[10px] text-slate-600 uppercase tracking-widest mt-2">Comprehensive mapping of all institutional vendors</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-white/10">
              {MOCK_SHOPS.map(shop => (
                <div key={shop.id} className="p-8 border border-white/5 hover:bg-[#080808] transition-colors relative group">
                  <div className="absolute top-8 right-8">
                    <div className={`w-2 h-2 rounded-full ${shop.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-red-500 opacity-50'}`}></div>
                  </div>
                  <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest block mb-2">{shop.type}</span>
                  <h4 className="text-2xl font-serif text-ivory mb-4 tracking-tight group-hover:italic transition-all">{shop.name}</h4>
                  <div className="space-y-2 mb-8">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center">
                      <svg className="w-3 h-3 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      {shop.location}
                    </p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center">
                      <svg className="w-3 h-3 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      {shop.hours}
                    </p>
                  </div>
                  <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                    <span className="text-ivory font-serif italic text-lg">{shop.rating} <span className="text-[10px] uppercase font-bold text-slate-700 tracking-tighter">Rating</span></span>
                    <button className="text-[10px] font-bold uppercase text-white hover:underline underline-offset-4 tracking-widest">Menu/Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
