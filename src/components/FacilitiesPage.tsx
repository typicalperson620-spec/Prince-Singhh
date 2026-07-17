import React from 'react';
import { Monitor, FlaskConical, Library, Trophy, Bus, Music, Stethoscope, Video, Activity, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function FacilitiesPage() {
  const facilities = [
    { title: 'Smart Classrooms', desc: 'Interactive digital boards and multimedia learning tools.', icon: Monitor },
    { title: 'Computer Lab', desc: 'State-of-the-art computer labs with high-speed internet.', icon: Monitor },
    { title: 'Science Lab', desc: 'Well-equipped physics, chemistry, and biology laboratories.', icon: FlaskConical },
    { title: 'Library', desc: 'Extensive collection of books, journals, and digital resources.', icon: Library },
    { title: 'Sports Ground', desc: 'Spacious grounds for cricket, football, and athletics.', icon: Trophy },
    { title: 'Transport', desc: 'Safe and secure school bus service across the city.', icon: Bus },
    { title: 'Music & Dance', desc: 'Dedicated rooms for vocal, instrumental, and dance training.', icon: Music },
    { title: 'Medical Room', desc: 'On-campus medical facility with trained staff for emergencies.', icon: Stethoscope },
    { title: 'CCTV Security', desc: '24/7 surveillance across the campus for student safety.', icon: Video },
    { title: 'Activity Rooms', desc: 'Special zones for arts, crafts, and indoor games.', icon: Activity },
  ];

  return (
    <div className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex-grow flex flex-col">
      <div className="text-center max-w-2xl mx-auto mb-12 mt-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mb-4">World-Class Facilities</h2>
        <p className="text-slate-600 text-lg">Providing a conducive environment for holistic development with modern infrastructure.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {facilities.map((fac, idx) => {
          const Icon = fac.icon;
          return (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              key={idx} 
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
                <Icon size={28} className="text-slate-600 group-hover:text-blue-600 transition-colors" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">{fac.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{fac.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
