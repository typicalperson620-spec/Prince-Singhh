import React, { useState } from 'react';
import { ImageRecord } from '../types';
import { X } from 'lucide-react';
import { motion } from 'motion/react';

export default function GalleryPage({ gallery }: { gallery: ImageRecord[] }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex-grow flex flex-col">
      <div className="text-center max-w-2xl mx-auto mb-12 mt-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mb-4">School Gallery</h2>
        <p className="text-slate-600 text-lg">Glimpses of our vibrant campus life, events, and activities.</p>
      </div>
      
      {gallery.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-slate-200 shadow-sm text-center text-slate-500">No images in gallery yet. Add some from the Admin portal.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {gallery.map((img, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 10) * 0.05 }}
              key={img.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm relative aspect-square cursor-pointer group hover:shadow-lg transition-all"
              onClick={() => setSelectedImage(img.image_data)}
            >
              <img
                src={img.image_data}
                alt="Gallery item"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm transition-opacity transform translate-y-4 group-hover:translate-y-0">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/95 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur-md transition-colors z-10"
            onClick={() => setSelectedImage(null)}
          >
            <X size={24} />
          </button>
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={selectedImage}
            alt="Expanded gallery view"
            className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
