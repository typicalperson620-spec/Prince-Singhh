import React, { useState, useEffect } from 'react';
import { ImageRecord } from '../types';
import { ChevronLeft, ChevronRight, FileText, Award, MapPin, Users, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home({ slideshow, setView }: { slideshow: ImageRecord[], setView: (view: string) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slideshow.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideshow.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slideshow.length]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % slideshow.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + slideshow.length) % slideshow.length);

  return (
    <div className="p-4 sm:p-6 max-w-[1280px] mx-auto w-full flex-grow flex flex-col gap-6">
      
      {/* Bento Grid Layout for Hero Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-6 min-h-[600px]">
        
        {/* Main Slideshow Area (Hero) - span 3 cols, 2 rows */}
        <div className="lg:col-span-3 lg:row-span-2 bg-slate-200 rounded-3xl overflow-hidden relative shadow-sm group border border-slate-200 min-h-[400px]">
          {slideshow.length > 0 ? (
            <>
              {slideshow.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentIndex ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={slide.image_data}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000"
                  />
                </div>
              ))}
              
              {slideshow.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-all z-20 border border-white/20 opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-all z-20 border border-white/20 opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight size={24} />
                  </button>
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {slideshow.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === currentIndex ? 'bg-white w-8' : 'bg-white/50 w-2 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-200 text-slate-400 z-0">
               <span className="text-lg font-medium">Add images via Admin Portal</span>
            </div>
          )}
        </div>

        {/* Quick Action: Admissions */}
        <div 
          onClick={() => setView('admissions')}
          className="lg:col-span-1 lg:row-span-1 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
            <FileText size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Admissions 2024</h3>
            <p className="text-sm text-slate-500">Online application and enrollment process.</p>
          </div>
        </div>

        {/* Quick Action: Results */}
        <div 
          onClick={() => setView('result')}
          className="lg:col-span-1 lg:row-span-1 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
            <Award size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Academic Results</h3>
            <p className="text-sm text-slate-500">View latest board and term examination marks.</p>
          </div>
        </div>
      </div>

      {/* Quick Stats Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
        {[
          { label: 'Students', value: '1000+', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Teachers', value: '30+', icon: BookOpen, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Years of Excellence', value: '25+', icon: Award, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Board Results', value: '100%', icon: Award, color: 'text-green-600', bg: 'bg-green-50' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm text-center flex flex-col items-center"
            >
              <div className={`w-12 h-12 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center mb-3`}>
                <Icon size={20} />
              </div>
              <h4 className="text-2xl font-bold text-slate-800 tracking-tight">{stat.value}</h4>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">{stat.label}</p>
            </motion.div>
          )
        })}
      </div>

    </div>
  );
}
