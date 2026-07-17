import React, { useMemo } from 'react';
import { FileText, Users } from 'lucide-react';
import { RteStudent } from '../types';

export default function RtePage({ content, students }: { content: string, students: RteStudent[] }) {
  const studentsByYear = useMemo(() => {
    const grouped = (students || []).reduce((acc, student) => {
      const year = student.year || 'Unknown Year';
      if (!acc[year]) acc[year] = [];
      acc[year].push(student);
      return acc;
    }, {} as Record<string, RteStudent[]>);
    
    // Sort years descending
    return Object.keys(grouped).sort((a, b) => b.localeCompare(a)).map(year => ({
      year,
      students: grouped[year]
    }));
  }, [students]);

  return (
    <div className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex-grow flex flex-col gap-6">
      <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-16 border border-slate-200 shadow-sm max-w-4xl mx-auto w-full">
        <div className="flex items-center gap-6 mb-10 pb-8 border-b border-slate-100">
          <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0">
            <FileText size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">RTE Admission</h2>
            <p className="text-slate-500 mt-1">Right to Education filings & notices.</p>
          </div>
        </div>
        <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-wrap font-medium leading-loose mb-12">
          {content || 'Information regarding RTE will be updated soon.'}
        </div>
        
        {studentsByYear.length > 0 && (
          <div className="mt-12 pt-12 border-t border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                <Users size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">Admitted Students</h3>
            </div>
            
            <div className="space-y-10">
              {studentsByYear.map(({ year, students }) => (
                <div key={year} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200">
                  <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                    <h4 className="font-bold text-slate-800 text-lg">Year {year}</h4>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{students.length} Students</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-widest bg-white">
                          <th className="p-4 pl-6">Student Name</th>
                          <th className="p-4">Father's Name</th>
                          <th className="p-4 pr-6">Class</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        {students.map((student) => (
                          <tr key={student.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                            <td className="p-4 pl-6 font-bold text-slate-800">{student.student_name}</td>
                            <td className="p-4 text-slate-600">{student.father_name}</td>
                            <td className="p-4 pr-6 text-slate-600">{student.class_name || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
