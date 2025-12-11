import React from 'react';
import { BrainCircuit, HeartHandshake } from 'lucide-react';

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">核心理念</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
          {/* Rationality */}
          <div className="group relative bg-slate-50 rounded-2xl p-8 hover:bg-blue-50 transition-colors duration-300 border border-slate-100">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <BrainCircuit size={120} className="text-blue-600" />
            </div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                <BrainCircuit size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">理性：数据驱动</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                运用 SQL、SPSS、Amos 等工具进行严谨的量化分析。在项目中，我构建数据模型验证复杂假设，通过精准调研优化产品功能。
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  指标拆解与量化
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  漏斗模型分析
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  复杂假设验证
                </li>
              </ul>
            </div>
          </div>

          {/* Romance */}
          <div className="group relative bg-slate-50 rounded-2xl p-8 hover:bg-cyan-50 transition-colors duration-300 border border-slate-100">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <HeartHandshake size={120} className="text-cyan-600" />
            </div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center mb-6 text-cyan-600">
                <HeartHandshake size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">浪漫：内容共情</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                基于对“人”的深刻理解进行内容创作与社群运营。无论是“城市观察”的策划，还是方言语音播报的温度，我都致力于用人文视角连接用户。
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                  情感化交互设计
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                  社群裂变与留存
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                  文化话题深度挖掘
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;