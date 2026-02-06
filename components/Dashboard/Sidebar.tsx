
import React from 'react';
import { AppSection, User } from '../../types';

interface Props {
  activeSection: AppSection;
  user: User;
  onNavigate: (section: AppSection) => void;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<Props> = ({ activeSection, user, onNavigate, onLogout, isOpen, onClose }) => {
  const navItems = [
    { id: 'Dashboard', label: 'THE DESK' },
    { id: 'Pulse', label: 'VITALS' },
    { id: 'Explorer', label: 'EXPLORER' },
    { id: 'Mess', label: 'PROVISIONS' },
    { id: 'AI-Mail', label: 'CORRESPONDENCE' },
    { id: 'Exchange', label: 'EXCHANGE' },
    { id: 'Cockpit', label: 'ACADEMICS' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      <div className={`w-64 bg-black border-r border-white/10 flex flex-col h-screen fixed left-0 top-0 z-50 transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-16">
            <h1 className="text-3xl font-serif text-ivory tracking-tighter italic">Hub.</h1>
            <button onClick={onClose} className="lg:hidden text-slate-500 hover:text-white">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="space-y-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id as AppSection);
                  onClose();
                }}
                className={`w-full flex items-center group transition-all duration-300 text-left`}
              >
                <div className={`h-px transition-all duration-500 mr-3 ${activeSection === item.id ? 'w-8 bg-white' : 'w-0 bg-slate-800 group-hover:w-4'}`}></div>
                <span className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                  activeSection === item.id ? 'text-white' : 'text-slate-600 group-hover:text-slate-300'
                }`}>
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-8 border-t border-white/5 bg-black">
          <div className="flex items-center space-x-4 mb-8">
            <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full grayscale hover:grayscale-0 transition-all border border-white/10" />
            <div className="overflow-hidden">
              <p className="text-[10px] font-bold tracking-widest text-white uppercase truncate">{user.name}</p>
              <p className="text-[9px] text-slate-600 uppercase tracking-widest truncate">{user.university.domain}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="group flex items-center text-slate-600 hover:text-white transition-all w-full"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Logout</span>
            <svg className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};
