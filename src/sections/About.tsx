import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Download, Database, BarChart3, Code2, FileSpreadsheet } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { icon: Code2, name: 'SQL 数据分析', level: 90 },
  { icon: BarChart3, name: 'Power BI 可视化', level: 85 },
  { icon: FileSpreadsheet, name: 'Excel 高级应用', level: 88 },
  { icon: Database, name: '数据清洗与治理', level: 85 },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Card 3D flip entrance
      const cardTrigger = ScrollTrigger.create({
        trigger: cardRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(cardRef.current,
            { opacity: 0, rotateY: -45 },
            { opacity: 1, rotateY: 0, duration: 0.8, ease: 'expo.out' }
          );
        },
        once: true
      });
      triggersRef.current.push(cardTrigger);
      
      // Content animations
      const contentTrigger = ScrollTrigger.create({
        trigger: '.about-content',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.about-label',
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' }
          );
          
          gsap.fromTo('.about-title span',
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'expo.out', delay: 0.2 }
          );
          
          gsap.fromTo('.about-desc',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', delay: 0.5 }
          );
          
          gsap.fromTo('.skill-item',
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: 'expo.out', delay: 0.6 }
          );
          
          gsap.fromTo('.about-btn',
            { opacity: 0, y: 20, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'expo.out', delay: 0.9 }
          );
        },
        once: true
      });
      triggersRef.current.push(contentTrigger);
    }, sectionRef);
    
    return () => {
      triggersRef.current.forEach(trigger => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="relative py-24 lg:py-32 w-full"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* 3D Card */}
          <div className="relative flex justify-center" style={{ perspective: '1500px' }}>
            <div 
              ref={cardRef}
              className="relative group cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front of card */}
              <div className="relative w-[300px] h-[400px] sm:w-[350px] sm:h-[467px] rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                <img 
                  src="/hero-portrait.jpg" 
                  alt="关于谢佳佳"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/80 via-transparent to-transparent" />
                
                {/* Stats overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#ff8800]">3+</div>
                      <div className="text-xs text-white/70">项目经验</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#ff8800]">2</div>
                      <div className="text-xs text-white/70">实习经历</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#ff8800]">10万+</div>
                      <div className="text-xs text-white/70">数据处理</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#ff8800]/30 rounded-full" />
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#ff8800]/10 rounded-lg rotate-12" />
            </div>
          </div>
          
          {/* Content */}
          <div className="about-content space-y-6">
            {/* Label */}
            <div className="about-label flex items-center gap-3">
              <div className="w-12 h-[2px] bg-[#ff8800]" />
              <span className="text-[#ff8800] font-medium uppercase tracking-wider">关于我</span>
            </div>
            
            {/* Title */}
            <h2 className="about-title text-4xl sm:text-5xl font-bold text-white leading-tight">
              {'将数据转化为'.split('').map((char, i) => (
                <span key={i} className="inline-block">{char}</span>
              ))}
              <br />
              <span className="text-gradient">{'商业价值'.split('').map((char, i) => (
                <span key={i} className="inline-block">{char}</span>
              ))}</span>
            </h2>
            
            {/* Description */}
            <p className="about-desc text-lg text-[#afafaf] leading-relaxed">
              我是广州商学院软件工程专业的应届毕业生，拥有南方电网和沃尔玛的数据分析实习经历。
              擅长从海量数据中提取关键洞察，通过可视化工具将复杂信息转化为清晰的商业建议。
              数据敏感度高，自学能力强，能够快速适应快节奏的业务环境。
            </p>
            
            {/* Skills */}
            <div className="space-y-4 pt-4">
              <h3 className="text-white font-semibold text-lg">核心技能</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div 
                    key={index}
                    className="skill-item flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-xl border border-white/5 hover:border-[#ff8800]/30 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 bg-[#ff8800]/10 rounded-lg flex items-center justify-center group-hover:bg-[#ff8800]/20 transition-colors">
                      <skill.icon className="w-5 h-5 text-[#ff8800]" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-medium text-sm">{skill.name}</div>
                      <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#ff8800] to-[#ffaa44] rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-[#ff8800] font-semibold text-sm">{skill.level}%</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Education */}
            <div className="pt-4 space-y-3">
              <h3 className="text-white font-semibold text-lg">教育背景</h3>
              <div className="flex items-start gap-4 p-4 bg-[#1a1a1a] rounded-xl border border-white/5">
                <div className="w-10 h-10 bg-[#ff8800]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-[#ff8800]" />
                </div>
                <div>
                  <div className="text-white font-medium">广州商学院 · 软件工程 · 本科</div>
                  <div className="text-[#afafaf] text-sm mt-1">2022.09 - 2026.06</div>
                  <div className="text-[#afafaf] text-sm mt-1">主修：大数据分析、数据结构与算法、数据库系统概论</div>
                </div>
              </div>
            </div>
            
            {/* CTA Button */}
            <div className="about-btn pt-4">
              <Button 
                className="bg-[#ff8800] hover:bg-[#ff9900] text-black font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#ff8800]/30"
              >
                <Download className="mr-2 w-5 h-5" />
                下载简历
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
