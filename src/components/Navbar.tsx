import React from 'react';
import { Settings } from '../types';
import { Menu, X, GraduationCap } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setView: (view: any) => void;
  settings?: Settings;
}

export default function Navbar({ currentView, setView, settings }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'academics', label: 'Academics' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'rte', label: 'RTE' },
    { id: 'result', label: 'Result' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm sticky top-0 z-50 shrink-0 transition-all duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex flex-col cursor-pointer" onClick={() => setView('home')}>
            <div className="flex items-center gap-2">
              {settings?.logo ? (
                <img src={settings.logo} alt="Logo" className="h-10 w-auto object-contain" />
              ) : (
                <GraduationCap className="text-blue-600" size={28} />
              )}
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-blue-900">RES. APN PUBLIC SCHOOL</h1>
            </div>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-widest pl-9">ESTD. 2005 | {settings?.address?.split(',').slice(-1)[0]?.trim() || 'Bihar 801103'}</p>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-4 xl:gap-6 items-center text-sm font-medium text-slate-600">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`transition-colors hover:text-blue-600 ${
                  currentView === item.id ? 'text-blue-600 font-bold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="h-4 w-px bg-slate-200 mx-2"></div>
            <button
              onClick={() => setView('admissions')}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white rounded-lg text-xs font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              APPLY NOW
            </button>
            <button
              onClick={() => setView('admin')}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-lg text-xs font-bold transition-colors"
            >
              ADMIN
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1 max-h-[70vh] overflow-y-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 rounded-xl text-base font-medium transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 flex gap-2">
              <button
                onClick={() => { setView('admissions'); setIsOpen(false); }}
                className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-md"
              >
                APPLY NOW
              </button>
              <button
                onClick={() => { setView('admin'); setIsOpen(false); }}
                className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold border border-slate-200"
              >
                ADMIN
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
