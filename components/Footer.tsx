import React from 'react';
import { Mail, Phone, Github, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="mb-8 md:mb-0 text-center md:text-left">
             <h2 className="text-2xl font-bold text-slate-900">期待与您合作</h2>
             <p className="text-slate-500 mt-2">拥有数据思维的运营人，随时准备迎接新挑战。</p>
          </div>
          
          <div className="flex flex-col gap-4">
            <a href="mailto:13857829959@163.com" className="flex items-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-blue-600 transition-colors">
              <Mail size={18} />
              <span>13857829959@163.com</span>
            </a>
            <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 text-slate-700 rounded-lg border border-slate-200">
              <Phone size={18} />
              <span>13857829959</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">© 2025 黄奕萱 Portfolio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Github size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;