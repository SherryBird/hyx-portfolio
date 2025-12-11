import React from 'react';
import { AIGC_GALLERY } from '../constants';
import { Sparkles } from 'lucide-react';

const Gallery: React.FC = () => {
  return (
    <section id="aigc" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
             <Sparkles className="text-blue-500" size={28} />
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900">AIGC 视觉探索</h2>
          </div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            利用 Midjourney 等工具，探索理性数据之外的感性边界。
            <br />
            <span className="text-sm text-slate-400">（以下展示不同比例的生成效果：16:9, 9:16, 4:3, 3:4）</span>
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Masonry Layout using Tailwind Columns */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {AIGC_GALLERY.map((item) => (
            <div 
              key={item.id} 
              className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-slate-100"
            >
              <img 
                src={item.src} 
                alt={item.title}
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white font-medium text-sm translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </p>
                <p className="text-slate-300 text-xs mt-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  Aspect Ratio: {item.aspect}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;