
import React from 'react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100] glass-panel border-b border-white/5 transition-all duration-300">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => window.location.hash = ""}
        >
          <div className="bg-accent-purple p-2 rounded-xl shadow-[0_0_20px_rgba(124,58,237,0.4)] group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 18h.01M8 21h8a2-2 0 002-2V5a2-2 0 00-2-2H8a2-2 0 00-2 2v14a2-2 0 002 2z" />
            </svg>
          </div>
          <span className="text-xl font-black tracking-tighter text-white">
            Phone<span className="text-accent-purple">Pro</span>
          </span>
        </div>

        {/* Traditional Nav Buttons */}
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => window.location.hash = ""}
            className="text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-accent-purple transition-all"
          >
            Каталог
          </button>
        </nav>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleDarkMode}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all"
          >
            {isDarkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>
            )}
          </button>

          <button 
            onClick={() => window.location.hash = "#/dashboard"}
            className="myops-gradient px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white hover:opacity-90 transition-all shadow-[0_10px_20px_rgba(124,58,237,0.2)]"
          >
            Админ
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
