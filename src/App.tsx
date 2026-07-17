import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppData } from './types';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AboutPage from './components/AboutPage';
import AcademicsPage from './components/AcademicsPage';
import FacilitiesPage from './components/FacilitiesPage';
import AdmissionsPage from './components/AdmissionsPage';
import RtePage from './components/RtePage';
import ResultPage from './components/ResultPage';
import GalleryPage from './components/GalleryPage';
import ContactPage from './components/ContactPage';
import AdminPanel from './components/AdminPanel';
import { MessageCircle, ArrowUp } from 'lucide-react';

type View = 'home' | 'about' | 'academics' | 'admissions' | 'facilities' | 'gallery' | 'rte' | 'result' | 'contact' | 'admin';

export default function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [currentView, setCurrentView] = useState<View>('home');
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500 font-medium">Loading RES. APN PUBLIC SCHOOL...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex flex-col">
      <Navbar currentView={currentView} setView={setCurrentView} settings={data?.settings} />
      
      <main className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div key="home" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <Home slideshow={data?.slideshow || []} setView={setCurrentView} />
            </motion.div>
          )}
          {currentView === 'about' && (
            <motion.div key="about" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <AboutPage />
            </motion.div>
          )}
          {currentView === 'academics' && (
            <motion.div key="academics" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <AcademicsPage />
            </motion.div>
          )}
          {currentView === 'facilities' && (
            <motion.div key="facilities" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <FacilitiesPage />
            </motion.div>
          )}
          {currentView === 'admissions' && (
            <motion.div key="admissions" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <AdmissionsPage />
            </motion.div>
          )}
          {currentView === 'rte' && (
            <motion.div key="rte" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <RtePage content={data?.pages?.rte || ''} students={data?.rte_students || []} />
            </motion.div>
          )}
          {currentView === 'result' && (
            <motion.div key="result" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <ResultPage content={data?.pages?.result || ''} results={data?.student_results || []} />
            </motion.div>
          )}
          {currentView === 'gallery' && (
            <motion.div key="gallery" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <GalleryPage gallery={data?.gallery || []} />
            </motion.div>
          )}
          {currentView === 'contact' && (
            <motion.div key="contact" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <ContactPage settings={data?.settings} />
            </motion.div>
          )}
          {currentView === 'admin' && (
            <motion.div key="admin" className="flex-grow flex flex-col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <AdminPanel data={data} onDataChange={fetchData} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-slate-900 text-slate-300 mt-12 shrink-0">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <h3 className="text-xl font-bold text-white mb-4">RES. APN PUBLIC SCHOOL</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Building Bright Futures Through Quality Education since 2005.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCurrentView('about')} className="hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => setCurrentView('academics')} className="hover:text-white transition-colors">Academics</button></li>
                <li><button onClick={() => setCurrentView('admissions')} className="hover:text-white transition-colors">Admissions</button></li>
                <li><button onClick={() => setCurrentView('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCurrentView('gallery')} className="hover:text-white transition-colors">Gallery</button></li>
                <li><button onClick={() => setCurrentView('result')} className="hover:text-white transition-colors">Results</button></li>
                <li><button onClick={() => setCurrentView('rte')} className="hover:text-white transition-colors">RTE</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Connect</h4>
              <p className="text-sm text-slate-400 mb-2">{data?.settings?.phone}</p>
              <p className="text-sm text-slate-400">{data?.settings?.email}</p>
            </div>
          </div>
        </div>
        <div className="px-4 sm:px-8 py-4 bg-slate-950 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-slate-800">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest text-center sm:text-left">
            © {new Date().getFullYear()} RES. APN PUBLIC SCHOOL. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
             <span className="h-2 w-2 rounded-full bg-green-500"></span>
             <span className="text-[10px] font-bold text-slate-500 uppercase">SERVER STATUS: ONLINE</span>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <a 
          href={`https://wa.me/91${data?.settings?.phone?.replace(/\D/g, '') || '9835486950'}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={28} />
        </a>
        <AnimatePresence>
          {showScrollTop && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="w-12 h-12 bg-white text-slate-800 rounded-full flex items-center justify-center shadow-lg border border-slate-200 hover:bg-slate-50 transition-colors ml-auto"
              aria-label="Scroll to top"
            >
              <ArrowUp size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
