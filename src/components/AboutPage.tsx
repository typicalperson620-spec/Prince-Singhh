import React from 'react';
import { Users, BookOpen, Clock, Award, ShieldCheck, Target } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutPage() {
  const stats = [
    { label: 'Students', value: '1000+', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Teachers', value: '30+', icon: BookOpen, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Years of Excellence', value: '25+', icon: Clock, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Board Results', value: '100%', icon: Award, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex-grow flex flex-col gap-8">
      {/* Hero Section for About */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <ShieldCheck size={200} />
        </div>
        <div className="max-w-3xl relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mb-6">About RES. APN PUBLIC SCHOOL</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            Established in 2005, RES. APN PUBLIC SCHOOL is dedicated to providing quality education
            and fostering holistic development in every student. Located in the heart of Bihta,
            Mahadeopur Phulari, Bihar, we strive for excellence in academics and character building.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our mission is to empower future generations through a comprehensive curriculum, state-of-the-art facilities, and a nurturing environment that encourages curiosity, creativity, and critical thinking.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center group hover:border-blue-300 transition-colors"
            >
              <div className={`w-16 h-16 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-800 tracking-tight mb-1">{stat.value}</h3>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl p-8 sm:p-12 shadow-lg text-white">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm">
            <Target size={24} className="text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="text-blue-100 leading-relaxed">
            To be a center of excellence in education, nurturing young minds to become responsible global citizens with strong moral values, academic brilliance, and a lifelong passion for learning.
          </p>
        </div>
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
            <Award size={24} className="text-orange-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h3>
          <p className="text-slate-600 leading-relaxed">
            To provide a stimulating learning environment that challenges students to reach their highest potential. We focus on intellectual, physical, and emotional growth through innovative teaching methodologies and individual attention.
          </p>
        </div>
      </div>
    </div>
  );
}
