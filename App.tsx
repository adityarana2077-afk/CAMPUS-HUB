
import React, { useState, useEffect } from 'react';
import { University, User, AppSection } from './types';
import { CollegeSelector } from './components/Login/CollegeSelector';
import { LoginForm } from './components/Login/LoginForm';
import { Sidebar } from './components/Dashboard/Sidebar';
import { Overview } from './components/Dashboard/Overview';
import { AIMail } from './components/Dashboard/AIMail';
import { MessMenuComponent } from './components/Dashboard/MessMenu';
import { Pulse } from './components/Dashboard/Pulse';
import { Exchange } from './components/Dashboard/Exchange';
import { Explorer } from './components/Dashboard/Explorer';
import { Cockpit } from './components/Dashboard/Cockpit';

const PlaceholderSection: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-[80vh] text-center px-10">
    <h2 className="text-4xl md:text-6xl font-serif italic text-white mb-6 border-b border-white/10 pb-4">{title}</h2>
    <p className="text-slate-600 text-[10px] uppercase tracking-[0.5em]">This volume of the archives is currently under restoration.</p>
  </div>
);

const App: React.FC = () => {
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeSection, setActiveSection] = useState<AppSection>('Dashboard');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 800);
  }, []);

  if (!isLoaded) return (
    <div className="h-screen bg-black flex flex-col items-center justify-center space-y-6">
      <div className="w-12 h-[1px] bg-white animate-pulse"></div>
      <div className="text-ivory font-serif italic text-2xl tracking-tighter">Initialising Archives...</div>
    </div>
  );

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedUniversity(null);
    setActiveSection('Dashboard');
    setIsSidebarOpen(false);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 md:p-6 relative overflow-hidden bg-grid">
        {!selectedUniversity ? (
          <CollegeSelector onSelect={setSelectedUniversity} />
        ) : (
          <div className="animate-fadeIn w-full max-w-md">
             <LoginForm 
                university={selectedUniversity} 
                onBack={() => setSelectedUniversity(null)}
                onLogin={(email) => setCurrentUser({
                  id: 'u1',
                  email,
                  name: 'Alex Johnson',
                  university: selectedUniversity,
                  gpa: 3.85,
                  major: 'Theoretical Physics',
                  avatar: 'https://picsum.photos/seed/user123/150/150'
                })}
              />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-slate-100 selection:bg-white selection:text-black">
      <Sidebar 
        activeSection={activeSection} 
        user={currentUser} 
        onNavigate={setActiveSection} 
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="lg:ml-64 p-4 md:p-8 lg:p-12 min-h-screen relative z-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 md:mb-20 border-b border-white/5 pb-8 md:pb-12 gap-6">
          <div className="flex items-center space-x-4 md:space-x-6">
             <button 
               onClick={() => setIsSidebarOpen(true)}
               className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white transition-colors"
             >
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
               </svg>
             </button>
             <div className="w-10 h-10 md:w-12 md:h-12 grayscale flex-shrink-0">
               <img src={currentUser.university.logo} alt="" className="w-full h-full object-contain" />
             </div>
             <div>
               <h2 className="text-xl md:text-2xl font-serif text-ivory tracking-tight leading-none mb-1">{currentUser.university.name}</h2>
               <p className="text-[9px] md:text-[10px] font-bold text-slate-600 uppercase tracking-[0.3em]">Institutional Repository</p>
             </div>
          </div>
          
          <div className="flex items-center justify-between md:justify-end space-x-8">
            <button className="text-slate-600 hover:text-white transition-all relative group flex items-center">
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest mr-2">Status</span>
              <span className="inline-block w-1.5 h-1.5 bg-white rounded-full"></span>
            </button>
            <div className="text-right">
              <p className="text-[9px] md:text-[10px] font-bold tracking-widest text-white uppercase">{currentUser.name}</p>
              <p className="text-[8px] md:text-[9px] text-slate-600 uppercase tracking-widest">{currentUser.major}</p>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-2 md:px-0">
          {activeSection === 'Dashboard' && <Overview user={currentUser} />}
          {activeSection === 'Pulse' && <Pulse />}
          {activeSection === 'Mess' && <MessMenuComponent />}
          {activeSection === 'AI-Mail' && <AIMail />}
          {activeSection === 'Exchange' && <Exchange />}
          {activeSection === 'Explorer' && <Explorer />}
          {activeSection === 'Cockpit' && <Cockpit user={currentUser} />}
        </div>
        
        <footer className="mt-20 md:mt-32 border-t border-white/5 pt-8 md:pt-12 text-center pb-12">
           <p className="text-[8px] md:text-[9px] text-slate-700 uppercase tracking-[0.6em]">&copy; 2024 University Archive Management Systems</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
