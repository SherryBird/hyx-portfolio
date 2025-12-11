import React from 'react';
import { EDUCATION } from '../constants';
import { GraduationCap } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">教育背景</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="group bg-slate-50 rounded-xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100">
              <div className="mb-6 flex justify-between items-start">
                <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-slate-700 font-bold text-sm border border-slate-200">
                  {edu.logoPlaceholder}
                </div>
                <GraduationCap className="text-slate-300 group-hover:text-cyan-500 transition-colors" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">{edu.school}</h3>
              <p className="text-cyan-600 font-medium text-sm mb-4">{edu.degree}</p>
              <p className="text-slate-400 text-xs mb-6 uppercase tracking-wider">{edu.period}</p>
              
              <div className="space-y-2">
                {edu.details.map((detail, dIdx) => (
                  <div key={dIdx} className="text-slate-600 text-sm py-1 border-b border-slate-200 last:border-0">
                    {detail}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;