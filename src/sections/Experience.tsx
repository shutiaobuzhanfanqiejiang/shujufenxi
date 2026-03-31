import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Zap, ShoppingCart, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 1,
    company: '南方电网互联网服务有限公司',
    position: '数据分析实习生',
    period: '2026.02 - 至今',
    icon: Zap,
    color: '#ff8800',
    achievements: [
      {
        title: '供应链效能分析',
        description: '独立负责区域仓库物资周转效率分析，运用SQL日处理完成10万量级能源工业品数据清洗与多维度关联分析，识别呆滞物资占比及周转瓶颈节点，输出库存优化建议报告'
      },
      {
        title: '价格监测看板开发',
        description: '搭建电力铜材价格波动监测可视化看板，实现多源数据自动聚合与异常价格预警，支持采购部门实时决策'
      }
    ]
  },
  {
    id: 2,
    company: '沃尔玛（中国）投资有限公司',
    position: '数据分析实习生',
    period: '2025.12 - 2026.02',
    icon: ShoppingCart,
    color: '#0066cc',
    achievements: [
      {
        title: '损耗预警模型搭建',
        description: '针对门店临期商品损耗痛点，运用SQL提取数万量级销售流水数据，完成数据清洗与特征工程，参与构建分品类损耗风险评分体系'
      },
      {
        title: '可视化决策支持',
        description: '开发动态损耗监控仪表盘（Power BI），实现门店-品类-日期三层下钻分析，预警准确率达85%+，推动临期商品处理响应时效提升'
      }
    ]
  }
];

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      const headerTrigger = ScrollTrigger.create({
        trigger: '.experience-header',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.experience-label',
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }
          );
          
          gsap.fromTo('.experience-title span',
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.03, ease: 'expo.out', delay: 0.1 }
          );
          
          gsap.fromTo('.experience-desc',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', delay: 0.4 }
          );
        },
        once: true
      });
      triggersRef.current.push(headerTrigger);
      
      // Timeline items animation
      experiences.forEach((_, index) => {
        const itemTrigger = ScrollTrigger.create({
          trigger: `.timeline-item-${index}`,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(`.timeline-item-${index}`,
              { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
              { opacity: 1, x: 0, duration: 0.7, delay: index * 0.2, ease: 'expo.out' }
            );
            
            gsap.fromTo(`.timeline-dot-${index}`,
              { scale: 0 },
              { scale: 1, duration: 0.4, delay: index * 0.2 + 0.3, ease: 'back.out(1.7)' }
            );
            
            gsap.fromTo(`.timeline-achievement-${index} .achievement-card`,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, delay: index * 0.2 + 0.4, ease: 'expo.out' }
            );
          },
          once: true
        });
        triggersRef.current.push(itemTrigger);
      });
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
      id="experience"
      className="relative py-24 lg:py-32 w-full"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ff8800]/30 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="experience-header text-center mb-16">
          <div className="experience-label inline-flex items-center gap-2 px-4 py-2 bg-[#ff8800]/10 rounded-full mb-6">
            <Briefcase className="w-4 h-4 text-[#ff8800]" />
            <span className="text-[#ff8800] font-medium text-sm">实习经历</span>
          </div>
          
          <h2 className="experience-title text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            {'我的职业旅程'.split('').map((char, i) => (
              <span key={i} className="inline-block">{char}</span>
            ))}
          </h2>
          
          <p className="experience-desc text-lg text-[#afafaf] max-w-2xl mx-auto">
            在南方电网和沃尔玛的实习经历，让我积累了扎实的数据分析实战经验
          </p>
        </div>
        
        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#ff8800]/50 via-[#ff8800]/30 to-transparent hidden lg:block" />
          
          {experiences.map((exp, index) => (
            <div 
              key={exp.id}
              className={`timeline-item-${index} relative mb-16 last:mb-0`}
            >
              <div className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="bg-[#1a1a1a] rounded-3xl p-6 lg:p-8 border border-white/5 hover:border-[#ff8800]/30 transition-all duration-500">
                    {/* Company header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div 
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${exp.color}20` }}
                      >
                        <exp.icon className="w-7 h-7" style={{ color: exp.color }} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{exp.company}</h3>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-[#ff8800] font-medium">{exp.position}</span>
                          <span className="text-[#afafaf]">·</span>
                          <span className="text-[#afafaf]">{exp.period}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Achievements */}
                    <div className={`timeline-achievement-${index} space-y-4`}>
                      {exp.achievements.map((achievement, i) => (
                        <div 
                          key={i}
                          className="achievement-card bg-[#242424] rounded-xl p-4 border border-white/5 hover:border-[#ff8800]/20 transition-all duration-300 group"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-[#ff8800]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#ff8800]/20 transition-colors">
                              <ChevronRight className="w-4 h-4 text-[#ff8800]" />
                            </div>
                            <div>
                              <h4 className="text-white font-semibold text-sm mb-1">{achievement.title}</h4>
                              <p className="text-[#afafaf] text-xs leading-relaxed">{achievement.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className={`hidden lg:flex justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div 
                    className={`timeline-dot-${index} relative`}
                  >
                    <div className="w-6 h-6 bg-[#ff8800] rounded-full border-4 border-[#242424] shadow-lg shadow-[#ff8800]/30" />
                    <div className="absolute inset-0 w-6 h-6 bg-[#ff8800] rounded-full animate-ping opacity-30" />
                  </div>
                </div>
                
                {/* Empty space for alternating layout */}
                <div className={`hidden lg:block ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
