import React from 'react';
import { BookOpen, Laptop, Beaker, Users, GraduationCap, Palette } from 'lucide-react';
import { motion } from 'motion/react';

export default function AcademicsPage() {
  const sections = [
    { title: 'Pre-Primary', desc: 'Foundational learning through play, creativity, and sensory exploration in a nurturing environment.', icon: Palette, color: 'text-pink-600', bg: 'bg-pink-100' },
    { title: 'Primary', desc: 'Building strong fundamentals in literacy, numeracy, and environmental awareness.', icon: Users, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Middle School', desc: 'Encouraging independent thinking, project-based learning, and comprehensive subject knowledge.', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Secondary', desc: 'Rigorous academic preparation focusing on board exams and conceptual clarity.', icon: GraduationCap, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Senior Secondary', desc: 'Specialized streams with expert guidance for higher education and career readiness.', icon: Award, color: 'text-orange-600', bg: 'bg-orange-100' },
    { title: 'Digital Learning', desc: 'Integration of technology with smart classrooms and digital resources for interactive learning.', icon: Laptop, color: 'text-teal-600', bg: 'bg-teal-100' },
  ];

  return (
    <div className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex-grow flex flex-col">
      <div className="text-center max-w-2xl mx-auto mb-12 mt-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mb-4">Academic Excellence</h2>
        <p className="text-slate-600 text-lg">Our comprehensive curriculum is designed to foster intellectual growth and practical skills at every stage of development.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((sec, idx) => {
          const Icon = sec.icon;
          return (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl ${sec.bg} ${sec.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{sec.title}</h3>
              <p className="text-slate-600 leading-relaxed">{sec.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// Simple Award icon fallback
function Award(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 15c-3 0-6-3-6-6s3-6 6-6 6 3 6 6-3 6-6 6z" />
      <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.11" />
    </svg>
  );
}
