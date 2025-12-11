import React from 'react';
import { APP_TITLE, APP_SUBTITLE } from '../constants';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 pt-16">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Text Content */}
        <div className="text-center md:text-left space-y-8">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold tracking-wider uppercase mb-2">
              Personal Portfolio
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-tight">
              运营的
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400">
                理性与浪漫
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-light text-slate-600 mt-4">
              {APP_SUBTITLE}
            </h2>
          </div>
          
          <p className="text-lg text-slate-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
            积累丰富的用户需求洞察与社媒热点调查心得。多次推动 0-1 项目落地，善于用数据思维验证复杂假设，用内容触达人心。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#experience" 
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
            >
              查看经历
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3 bg-white text-slate-700 border border-slate-200 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center justify-center"
            >
              联系方式
            </a>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
          <img 
            src="/assets/heroimage.png"
            alt="Workspace with data and creative tools" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent flex flex-col justify-end p-8">
            <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg max-w-xs ml-auto">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-slate-200 rounded w-3/4"></div>
                <div className="h-2 bg-slate-200 rounded w-1/2"></div>
                <div className="mt-4 flex gap-2">
                  <span className="text-xs font-bold text-blue-600">26级</span>
                  <span className="text-xs text-slate-500">中国人民大学</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-400">
        <ArrowDown size={24} />
      </div>
    </section>
  );
};

export default Hero;