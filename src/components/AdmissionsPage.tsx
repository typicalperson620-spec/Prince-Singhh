import React, { useState } from 'react';
import { FileText, CheckCircle, Upload, Calendar } from 'lucide-react';

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex-grow flex flex-col gap-6">
      
      <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl p-8 sm:p-16 shadow-lg text-white text-center">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">Admissions Open 2024-25</h2>
        <p className="text-blue-100 text-lg max-w-2xl mx-auto">Join RES. APN Public School and give your child the foundation for a bright future. Apply online today.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Process & Eligibility */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <Calendar className="text-blue-600" /> Admission Process
            </h3>
            <ul className="space-y-4">
              {[
                'Submit the online registration form.',
                'Attend the interactive session/test.',
                'Document verification process.',
                'Fee payment and confirmation.'
              ].map((step, i) => (
                <li key={i} className="flex gap-3 text-slate-600">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <span className="text-sm leading-relaxed">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <FileText className="text-orange-600" /> Required Documents
            </h3>
            <ul className="space-y-3">
              {[
                'Birth Certificate',
                'Previous Academic Records',
                'Transfer Certificate (TC)',
                'Aadhar Card (Student & Parents)',
                'Passport Size Photographs'
              ].map((doc, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                  <CheckCircle size={16} className="text-green-500" /> {doc}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Online Form */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Online Admission Form</h3>
          <p className="text-slate-500 mb-8 text-sm">Please fill out the details below. Our admission counselor will contact you shortly.</p>
          
          {submitted ? (
            <div className="bg-green-50 text-green-700 p-8 rounded-2xl flex flex-col items-center justify-center text-center border border-green-200 h-64">
              <CheckCircle size={48} className="mb-4 text-green-500" />
              <h4 className="text-xl font-bold mb-2">Application Submitted!</h4>
              <p>Thank you for applying. We will get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Student's Name</label>
                  <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" placeholder="Enter full name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Date of Birth</label>
                  <input required type="date" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Parent/Guardian Name</label>
                  <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" placeholder="Enter parent name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Contact Number</label>
                  <input required type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" placeholder="10-digit number" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input required type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" placeholder="Email address" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Class Applied For</label>
                  <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all">
                    <option value="">Select Class</option>
                    <option value="pre-primary">Pre-Primary</option>
                    <option value="primary">Primary (1-5)</option>
                    <option value="middle">Middle (6-8)</option>
                    <option value="secondary">Secondary (9-10)</option>
                    <option value="senior">Senior Secondary (11-12)</option>
                  </select>
                </div>
              </div>
              
              <div className="pt-4">
                <button type="submit" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                  <Upload size={20} /> Submit Application
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
