
import React, { useState, useEffect } from 'react';
import { MOCK_PLACES, MOCK_SHOPS } from '../../constants';
import { Place } from '../../types';

export const Explorer: React.FC = () => {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(MOCK_PLACES[0]);
  const [viewMode, setViewMode] = useState<'MAP' | 'VIBES' | 'SHOPS'>('MAP');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    if ("geolocation" in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.error("Location error:", error),
        { enableHighAccuracy: true }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  // Distance calculation helper (Haversine simplified for campus scale)
  const getDistance = (pLat: number, pLng: number) => {
    if (!userLocation) return null;
    const dist = Math.sqrt(Math.pow(pLat - userLocation.lat, 2) + Math.pow(pLng - userLocation.lng, 2)) * 111000; // approx meters
    return dist < 1000 ? `${Math.round(dist)}m` : `${(dist/1000).toFixed(1)}km`;
  };

  return (
    <div className="animate-fadeIn py-4 md:py-10">
      <div className="mb-8 md:mb-12 border-b border-white/10 pb-8 md:pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-serif text-white tracking-tighter italic">Navigator.</h1>
          <p className="text-slate-600 uppercase tracking-[0.4em] text-[10px] font-bold mt-4">Smart Campus Cartography & Spatial Awareness</p>
        </div>
        
        <div className="flex overflow-x-auto pb-2 md:pb-0 space-x-2 no-scrollbar">
          {['MAP', 'VIBES', 'SHOPS'].map((v) => (
            <button
              key={v}
              onClick={() => setViewMode(v as any)}
              className={`px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border flex-shrink-0 ${
                viewMode === v ? 'bg-white text-black border-white' : 'border-white/10 text-slate-500 hover:border-white/30'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        <div className="lg:col-span-8 space-y-8 md:space-y-12">
          {viewMode === 'MAP' && (
            <div className="relative aspect-square sm:aspect-video bg-[#050505] border border-white/10 overflow-hidden group">
              <div className="absolute inset-0 bg-grid opacity-20"></div>
              
              {/* Interactive SVG Layer (Stylized Campus Map) */}
              <div className="absolute inset-0 p-4 md:p-12 pointer-events-none">
                 <svg className="w-full h-full opacity-10" viewBox="0 0 100 100">
                    <path d="M10,20 L40,10 L90,30 L80,80 L20,90 Z" fill="none" stroke="white" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.2" strokeDasharray="2,2" />
                 </svg>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="relative w-full h-full p-8 md:p-12 overflow-hidden">
                    {MOCK_PLACES.map(p => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPlace(p)}
                        className={`absolute w-3 h-3 md:w-4 md:h-4 rounded-full border-2 transition-all transform hover:scale-150 pointer-events-auto ${
                          selectedPlace?.id === p.id ? 'bg-white border-black scale-125 z-20' : 'bg-black border-white/40'
                        }`}
                        style={{ 
                          top: `${(p.location.lat - 30.76) * 1000}%`, 
                          left: `${(p.location.lng - 76.78) * 1000}%` 
                        }}
                      >
                        <span className={`absolute -top-6 md:-top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[7px] md:text-[8px] font-bold uppercase tracking-widest transition-opacity ${selectedPlace?.id === p.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`}>
                          {p.name}
                        </span>
                      </button>
                    ))}

                    {/* Live User Location Marker */}
                    {userLocation && (
                      <div 
                        className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
                        style={{ 
                          top: `${(userLocation.lat - 30.76) * 1000}%`, 
                          left: `${(userLocation.lng - 76.78) * 1000}%` 
                        }}
                      >
                         <div className="w-full h-full bg-white/20 rounded-full animate-ping absolute"></div>
                         <div className="w-2 h-2 bg-white rounded-full relative m-2 shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
                      </div>
                    )}
                 </div>
              </div>

              {/* HUD / Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 bg-black/90 backdrop-blur-md p-4 md:p-6 border border-white/10 max-w-sm pointer-events-auto">
                <div className="flex justify-between items-start mb-2">
                   <div>
                      <p className="text-[8px] md:text-[9px] font-bold text-slate-500 uppercase tracking-widest">Active Node Target</p>
                      <h3 className="text-xl md:text-2xl font-serif text-white italic">{selectedPlace?.name}</h3>
                   </div>
                   <div className="text-right">
                      <p className="text-[8px] font-bold text-white uppercase tracking-widest">{getDistance(selectedPlace?.location.lat || 0, selectedPlace?.location.lng || 0) || '--'}</p>
                      <p className="text-[7px] text-slate-500 font-bold uppercase">DISTANCE</p>
                   </div>
                </div>
                <p className="text-[11px] md:text-xs text-slate-400 leading-relaxed line-clamp-2">{selectedPlace?.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                   <div className="flex space-x-2">
                      <span className="text-[8px] font-bold text-ivory uppercase tracking-widest px-2 py-0.5 border border-white/10">{selectedPlace?.vibe}</span>
                      <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest px-2 py-0.5 bg-emerald-950/20">{selectedPlace?.crowdLevel}% OCCUPANCY</span>
                   </div>
                   <button className="text-[9px] md:text-[10px] font-bold uppercase text-white hover:underline">Route</button>
                </div>
              </div>

              <div className="absolute top-4 right-4 md:top-8 md:right-8 flex flex-col space-y-2 pointer-events-auto">
                 <button className="w-8 h-8 md:w-10 md:h-10 bg-black border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">+</button>
                 <button className="w-8 h-8 md:w-10 md:h-10 bg-black border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">-</button>
                 <button 
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`w-8 h-8 md:w-10 md:h-10 border transition-all flex items-center justify-center ${isFollowing ? 'bg-white text-black border-white' : 'bg-black text-white border-white/10'}`}
                  title="Follow My Location"
                 >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                 </button>
              </div>
            </div>
          )}

          {viewMode === 'VIBES' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {MOCK_PLACES.map(place => (
                <div key={place.id} className="p-6 md:p-8 border border-white/5 bg-black hover:bg-[#050505] transition-all group">
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{place.vibe} ATMOSPHERE</span>
                    <div className="text-right">
                       <p className="text-[8px] md:text-[9px] font-bold text-slate-700 uppercase tracking-widest mb-1">DENSITY INDEX</p>
                       <div className="w-20 md:w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full transition-all duration-1000 ${place.crowdLevel > 70 ? 'bg-red-500' : place.crowdLevel > 40 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${place.crowdLevel}%` }}></div>
                       </div>
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif text-white tracking-tight group-hover:italic transition-all mb-4">{place.name}</h3>
                  <p className="text-sm text-slate-500 italic mb-8 border-l border-white/10 pl-4">{place.description}</p>
                  <div className="space-y-4">
                    {place.reviews.map((rev, i) => (
                      <p key={i} className="text-[10px] text-slate-400 uppercase tracking-widest italic font-mono">{rev}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {viewMode === 'SHOPS' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
               {MOCK_SHOPS.map(shop => (
                 <div key={shop.id} className="p-6 border border-white/5 bg-[#030303] group hover:border-white/20 transition-all flex flex-col justify-between">
                    <div>
                      <span className="text-[8px] font-bold text-slate-600 uppercase tracking-[0.2em]">{shop.type}</span>
                      <h4 className="text-lg font-serif text-ivory mt-2 mb-4 group-hover:text-white">{shop.name}</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-2 flex items-center">
                         <svg className="w-3 h-3 mr-1 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                         {shop.location}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                       <span className={`text-[8px] font-bold uppercase ${shop.isOpen ? 'text-emerald-500' : 'text-rose-900'}`}>{shop.isOpen ? 'ONLINE' : 'OFFLINE'}</span>
                       <span className="text-xs font-serif italic text-white">{shop.rating}</span>
                    </div>
                 </div>
               ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-8 md:space-y-12">
          <section className="bg-white/5 p-6 md:p-8 border border-white/10">
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.4em] mb-8">Spatial Analytics</h3>
            <div className="space-y-8">
              <div>
                <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mb-3">Live Proximity Radar</p>
                <div className="space-y-4">
                  {MOCK_PLACES.slice(0, 3).map(p => (
                    <div key={p.id} className="flex justify-between items-center text-[10px] text-slate-300 uppercase tracking-widest">
                       <span>{p.name}</span>
                       <span className="font-mono text-white">{getDistance(p.location.lat, p.location.lng) || '--'}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-6 border-t border-white/5">
                <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mb-3">Atmosphere Alerts</p>
                <div className="p-4 bg-black border border-amber-900/30">
                  <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-1 flex items-center">
                    <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mr-2 animate-pulse"></span>
                    Noise Anomaly
                  </p>
                  <p className="text-[11px] text-slate-500 italic leading-relaxed">Elevated acoustic levels detected near Main Plaza. High student density.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="relative">
            <div className="absolute -inset-1 bg-white/5 animate-pulse rounded-none"></div>
            <div className="relative bg-black border border-white/10 p-6 md:p-8">
              <h3 className="text-xs font-bold text-white uppercase tracking-[0.4em] mb-6">X-Ray Overlay</h3>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest leading-loose mb-6 italic">
                Scanning subterranean utilities and structural availability...
              </p>
              <button className="w-full bg-white text-black text-[10px] font-bold uppercase tracking-[0.4em] py-4 hover:bg-ivory transition-all shadow-xl">ACTIVATE AR CORE</button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
