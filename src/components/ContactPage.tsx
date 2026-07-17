import React from 'react';
import { Settings } from '../types';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactPage({ settings }: { settings?: Settings }) {
  return (
    <div className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex-grow flex flex-col">
      <div className="text-center max-w-2xl mx-auto mb-12 mt-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mb-4">Contact Us</h2>
        <p className="text-slate-600 text-lg">We'd love to hear from you. Reach out for any inquiries or assistance.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-grow">
        
        {/* Contact Details Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-3xl p-8 sm:p-12 shadow-lg flex flex-col justify-between"
        >
          <div>
            <h3 className="text-2xl font-bold mb-8">Get in Touch</h3>
            <div className="space-y-8">
              <div className="flex gap-6 items-start group">
                <div className="bg-white/10 p-4 rounded-2xl group-hover:bg-white/20 transition-colors">
                  <MapPin className="text-blue-300 shrink-0" size={28} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-blue-200 uppercase tracking-widest mb-1">Address</h4>
                  <p className="text-lg leading-relaxed">{settings?.address || 'Bihta, Mahadeopur Phulari, Bihar 801103'}</p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start group">
                <div className="bg-white/10 p-4 rounded-2xl group-hover:bg-white/20 transition-colors">
                  <Phone className="text-blue-300 shrink-0" size={28} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-blue-200 uppercase tracking-widest mb-1">Phone</h4>
                  <p className="text-2xl font-semibold">{settings?.phone || '098354 86950'}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="bg-white/10 p-4 rounded-2xl group-hover:bg-white/20 transition-colors">
                  <Mail className="text-blue-300 shrink-0" size={28} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-blue-200 uppercase tracking-widest mb-1">Email</h4>
                  <p className="text-lg">{settings?.email || 'info@resapn.com'}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form & Map */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6 flex flex-col"
        >
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex-grow">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Send us a Message</h3>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Name</label>
                  <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Phone</label>
                  <input required type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Message</label>
                <textarea required rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>

          {/* Simple Map Placeholder */}
          <div className="bg-slate-200 rounded-3xl p-4 border border-slate-200 h-[200px] flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Bihta,Bihar&zoom=12&size=800x200&sensor=false')] bg-cover bg-center opacity-40 mix-blend-multiply"></div>
            <div className="relative z-10 text-center text-slate-600 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-sm group-hover:scale-105 transition-transform cursor-pointer">
              <MapPin size={24} className="mx-auto mb-1 text-blue-600" />
              <p className="font-bold text-sm">Open in Google Maps</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
