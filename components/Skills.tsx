import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-600 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">掌握技能</h2>
          <p className="text-slate-400 max-w-2xl">
            跨越技术与人文的工具箱，支撑我从数据分析到创意落地的全流程工作。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SKILLS.map((category, idx) => (
            <div key={idx} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-600/20 rounded-lg text-blue-400">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-3 py-1 bg-slate-700 rounded-full text-sm text-slate-300 hover:bg-blue-600 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Visual Callout for SQL/Data */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 to-slate-900 rounded-2xl p-8 border border-blue-800 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
             <h3 className="text-2xl font-bold text-blue-100 mb-2">数据驱动决策能力</h3>
             <p className="text-slate-400">
               熟练使用 SQL 提取海量数据，结合 SPSS/Stata 进行统计推断，最终产出可视化报告。
             </p>
          </div>
          <div className="flex gap-4">
             <div className="text-center px-6 py-4 bg-slate-800 rounded-xl">
               <div className="text-3xl font-bold text-cyan-400 mb-1">SQL</div>
               <div className="text-xs text-slate-500 uppercase">Query</div>
             </div>
             <div className="text-center px-6 py-4 bg-slate-800 rounded-xl">
               <div className="text-3xl font-bold text-blue-400 mb-1">SEM</div>
               <div className="text-xs text-slate-500 uppercase">Model</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;