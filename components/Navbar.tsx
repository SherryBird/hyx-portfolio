import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // 1. 处理导航栏背景透明度
      setScrolled(window.scrollY > 50);

      // 2. 处理滚动监听 (Scroll Spy)
      // 获取所有 section 的元素
      const sections = navLinks.map(link => link.href.substring(1)); // 去掉 # 号拿到 id
      
      // 找到当前视窗内的 section
      // 逻辑：当前滚动距离 + 偏移量（比如导航栏高度+一点余量）
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          // 如果滚动位置在当前元素的顶部和底部之间
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '首页', href: '#home' },
    { name: '理念', href: '#philosophy' },
    { name: '经历', href: '#experience' },
    { name: '教育', href: '#education' },
    { name: '技能', href: '#skills' },
    { name: 'AIGC', href: '#aigc' }, // Added AIGC link
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          <div className="flex-shrink-0 flex items-center">
            <a href="#home" className={`text-xl font-bold tracking-tight ${scrolled ? 'text-slate-800' : 'text-slate-800'}`}>
              <span className="text-blue-600">黄奕萱</span> 作品集
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveSection(link.href.substring(1))} // 点击时立即高亮，防止滚动延迟
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md transform scale-105' // 激活状态：蓝底白字
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100' // 普通状态
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a 
              href="#contact" 
              className="ml-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              联系方式
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

{/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md shadow-lg absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => {
               const isActive = activeSection === link.href.substring(1);
               return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setIsOpen(false);
                    setActiveSection(link.href.substring(1));
                  }}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </a>
               )
            })}
             <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block text-blue-600 font-bold px-3 py-2 rounded-md text-base mt-2"
              >
                联系方式
              </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
