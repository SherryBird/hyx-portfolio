import React, { useState } from 'react';
import { EXPERIENCES } from '../constants';
import { ChevronRight, Database, Users, PenTool, Briefcase, ImageIcon } from 'lucide-react';

const Experience: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);

  const getIcon = (type: string) => {
    switch (type) {
      case 'data': return <Database size={20} />;
      case 'user': return <Users size={20} />;
      case 'content': return <PenTool size={20} />;
      default: return <Briefcase size={20} />;
    }
  };

  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Left: Section Header & Navigation */}
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">相关经历</h2>
            <p className="text-slate-600 mb-8">
              从校园媒体到书评周刊，从基层调研到国际交流。每一步都是对边界的探索。
            </p>
            
            <div className="space-y-2">
              {EXPERIENCES.map((exp) => (
                <button
                  key={exp.id}
                  onClick={() => setActiveId(exp.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between transition-all duration-300 ${
                    activeId === exp.id 
                      ? 'bg-white shadow-md text-blue-600 border-l-4 border-blue-600' 
                      : 'hover:bg-white/50 text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span className="font-medium truncate">{exp.role}</span>
                  {activeId === exp.id && <ChevronRight size={16} />}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Detail Card */}
          <div className="md:w-2/3">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className={`bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 ${
                  activeId === exp.id ? 'block opacity-100 translate-y-0' : 'hidden opacity-0 translate-y-4'
                }`}
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 sm:p-8 text-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                      <p className="text-blue-100 text-lg font-medium">{exp.company}</p>
                    </div>
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                      {getIcon(exp.type)}
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-blue-100 bg-blue-800/30 inline-block px-3 py-1 rounded-full">
                    {exp.period}
                  </p>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8">
                  {/* Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {exp.metrics.map((metric, idx) => (
                      <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <p className="text-blue-600 font-bold text-sm">{metric}</p>
                      </div>
                    ))}
                  </div>

                  {/* Description */}
                  <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
                    工作内容
                  </h4>
                  <ul className="space-y-4 mb-8">
                    {exp.description.map((desc, idx) => (
                      <li key={idx} className="flex items-start text-slate-600 leading-relaxed">
                        <span className="mr-3 mt-1.5 w-1.5 h-1.5 bg-slate-400 rounded-full flex-shrink-0"></span>
                        {desc}
                      </li>
                    ))}
                  </ul>

                  {/* Images Gallery */}
                  {exp.images && exp.images.length > 0 && (
                    <div className="mt-8 border-t border-slate-100 pt-6">
                      <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                        <ImageIcon size={16} className="text-slate-400"/>
                        项目剪影
                      </h4>
                      <div className={`grid gap-4 ${exp.images.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
                        {exp.images.map((img, idx) => (
                          <div key={idx} className="group relative rounded-xl overflow-hidden shadow-sm aspect-video bg-slate-100">
                             <img 
                               src={img} 
                               alt={`${exp.role} 剪影 ${idx + 1}`} 
                               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                             />
                             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;