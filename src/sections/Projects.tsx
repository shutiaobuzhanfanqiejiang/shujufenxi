import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Database, TrendingUp, MapPin, Calendar, Package } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'App元旦促活活动效果分析',
    category: '活动数据分析',
    image: '/project-1.jpg',
    icon: TrendingUp,
    description: '基于"评估活动效果、指导策略迭代"业务诉求，拆解核心指标为报名-达标转化率表现情况。',
    achievements: [
      '处理22,572条曝光用户数据，设计多表关联模型',
      '识别10.1/10.8两个营销节点的显著转化提升（点击转化率峰值达49.74%）',
      '完成4大投放渠道效能归因，提出资源位优化建议'
    ],
    tools: ['SQL', 'Excel', '漏斗分析'],
    period: '2025.12 - 2026.01'
  },
  {
    id: 2,
    title: '门店临期商品损耗预警分析',
    category: '损耗预警模型',
    image: '/project-2.jpg',
    icon: Package,
    description: '针对3家试点门店乳制品/烘焙类高损耗痛点，建立可复用的损耗预警分析框架。',
    achievements: [
      '独立编写SQL完成100000+条销售流水数据清洗',
      '识别出15%乳制品SKU周转天数超过保质期70%阈值',
      '预警准确率达85%+，推动临期商品处理响应时效提升'
    ],
    tools: ['SQL', 'Power BI', 'Excel'],
    period: '2025.01 - 2026.02'
  },
  {
    id: 3,
    title: '区域仓库物资周转效率分析',
    category: '供应链效能分析',
    image: '/project-3.jpg',
    icon: MapPin,
    description: '通过SKU标准化、地理可视化与ABC分类，构建三级调拨机制，支撑抢修物资24小时高效响应。',
    achievements: [
      '处理10000+条出入库记录，解决72000个SKU编码不一致问题',
      '清洗后数据可用率从67%提升至98%',
      '锁定14%品类占用62%呆滞资金，输出优化建议'
    ],
    tools: ['SQL', 'Power BI', 'ABC分类'],
    period: '2026.02 - 2026.03'
  }
];

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      const headerTrigger = ScrollTrigger.create({
        trigger: '.projects-header',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.projects-label',
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }
          );
          
          gsap.fromTo('.projects-title span',
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.03, ease: 'expo.out', delay: 0.1 }
          );
          
          gsap.fromTo('.projects-desc',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', delay: 0.4 }
          );
        },
        once: true
      });
      triggersRef.current.push(headerTrigger);
      
      // Project cards animation
      projects.forEach((_, index) => {
        const cardTrigger = ScrollTrigger.create({
          trigger: `.project-card-${index}`,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(`.project-card-${index}`,
              { opacity: 0, y: 80, rotateX: 15 },
              { opacity: 1, y: 0, rotateX: 0, duration: 0.7, delay: index * 0.15, ease: 'expo.out' }
            );
            
            gsap.fromTo(`.project-card-${index} .project-image`,
              { clipPath: 'inset(100% 0 0 0)' },
              { clipPath: 'inset(0% 0 0 0)', duration: 0.8, delay: index * 0.15 + 0.2, ease: 'expo.out' }
            );
          },
          once: true
        });
        triggersRef.current.push(cardTrigger);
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
      id="projects"
      className="relative py-24 lg:py-32 w-full"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ff8800]/30 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="projects-header text-center mb-16">
          <div className="projects-label inline-flex items-center gap-2 px-4 py-2 bg-[#ff8800]/10 rounded-full mb-6">
            <Database className="w-4 h-4 text-[#ff8800]" />
            <span className="text-[#ff8800] font-medium text-sm">我的项目</span>
          </div>
          
          <h2 className="projects-title text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            {'精选数据分析案例'.split('').map((char, i) => (
              <span key={i} className="inline-block">{char}</span>
            ))}
          </h2>
          
          <p className="projects-desc text-lg text-[#afafaf] max-w-2xl mx-auto">
            从活动效果分析到供应链优化，每个项目都体现了数据驱动决策的价值
          </p>
        </div>
        
        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className={`project-card-${index} group relative bg-[#1a1a1a] rounded-3xl overflow-hidden border border-white/5 hover:border-[#ff8800]/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#ff8800]/10`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Image */}
              <div className="project-image relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
                
                {/* Category badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full">
                  <project.icon className="w-4 h-4 text-[#ff8800]" />
                  <span className="text-white text-xs font-medium">{project.category}</span>
                </div>
                
                {/* Period badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full">
                  <Calendar className="w-3 h-3 text-[#afafaf]" />
                  <span className="text-[#afafaf] text-xs">{project.period}</span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#ff8800] transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-[#afafaf] text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                
                {/* Achievements */}
                <div className="space-y-2 mb-4">
                  {project.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-[#ff8800] rounded-full mt-2 flex-shrink-0" />
                      <span className="text-[#afafaf] text-xs leading-relaxed">{achievement}</span>
                    </div>
                  ))}
                </div>
                
                {/* Tools */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tools.map((tool, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 bg-[#ff8800]/10 text-[#ff8800] text-xs rounded-full"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                
                {/* View button */}
                <button className="flex items-center gap-2 text-white font-medium text-sm group/btn">
                  <span className="group-hover/btn:text-[#ff8800] transition-colors">查看详情</span>
                  <ExternalLink className="w-4 h-4 text-[#ff8800] transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
