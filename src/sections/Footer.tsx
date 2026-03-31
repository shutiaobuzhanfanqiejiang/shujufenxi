import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, ArrowUp, Code2, Database, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: '首页', href: '#hero' },
  { label: '关于', href: '#about' },
  { label: '项目', href: '#projects' },
  { label: '经历', href: '#experience' },
  { label: '联系', href: '#contact' }
];

const skills = [
  { label: 'SQL 分析', href: '#' },
  { label: 'Power BI', href: '#' },
  { label: '数据可视化', href: '#' },
  { label: 'Excel 高级', href: '#' }
];

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const footerTrigger = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 90%',
        onEnter: () => {
          gsap.fromTo('.footer-content',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }
          );
          
          gsap.fromTo('.footer-link',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'expo.out', delay: 0.2 }
          );
        },
        once: true
      });
      triggersRef.current.push(footerTrigger);
    }, footerRef);
    
    return () => {
      triggersRef.current.forEach(trigger => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      ref={footerRef}
      className="relative py-16 w-full border-t border-white/5"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#ff8800]/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="footer-content">
          {/* Main footer content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#ff8800] rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-black" />
                </div>
                <span className="text-2xl font-bold text-white">谢佳佳</span>
              </div>
              <p className="text-[#afafaf] leading-relaxed max-w-md mb-6">
                数据分析师，专注于将复杂数据转化为可执行的商业洞察。
                擅长 SQL、Power BI 和 Excel，致力于用数据驱动决策。
              </p>
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center border border-white/5">
                  <Database className="w-4 h-4 text-[#ff8800]" />
                </div>
                <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center border border-white/5">
                  <BarChart3 className="w-4 h-4 text-[#ff8800]" />
                </div>
                <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center border border-white/5">
                  <Code2 className="w-4 h-4 text-[#ff8800]" />
                </div>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">快速链接</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="footer-link text-[#afafaf] hover:text-[#ff8800] transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-[2px] bg-[#ff8800] transition-all duration-300" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Skills */}
            <div>
              <h4 className="text-white font-semibold mb-4">专业技能</h4>
              <ul className="space-y-3">
                {skills.map((skill, index) => (
                  <li key={index}>
                    <a 
                      href={skill.href}
                      className="footer-link text-[#afafaf] hover:text-[#ff8800] transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-[2px] bg-[#ff8800] transition-all duration-300" />
                      {skill.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />
          
          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#afafaf] text-sm">
              <span>© 2024 谢佳佳. 保留所有权利.</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:flex items-center gap-1">
                用 <Heart className="w-3 h-3 text-[#ff8800] fill-[#ff8800]" /> 和数据分析构建
              </span>
            </div>
            
            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-[#afafaf] hover:text-[#ff8800] transition-colors duration-300 group"
            >
              <span className="text-sm">回到顶部</span>
              <div className="w-8 h-8 bg-[#1a1a1a] rounded-full flex items-center justify-center border border-white/5 group-hover:border-[#ff8800]/30 group-hover:bg-[#ff8800]/10 transition-all duration-300">
                <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
