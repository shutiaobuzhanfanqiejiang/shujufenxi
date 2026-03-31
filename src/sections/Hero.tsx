import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Mail, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [typedText, setTypedText] = useState('');
  const fullText = '嗨，我是 谢佳佳';
  
  // Typing effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content animations
      gsap.fromTo('.hero-label',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'expo.out' }
      );
      
      gsap.fromTo('.hero-title-line',
        { opacity: 0, y: 80, rotateX: 90 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.8, delay: 0.5, ease: 'expo.out', stagger: 0.1 }
      );
      
      gsap.fromTo('.hero-subtitle',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.8, ease: 'expo.out' }
      );
      
      gsap.fromTo('.hero-desc',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, delay: 1, ease: 'expo.out' }
      );
      
      gsap.fromTo('.hero-buttons',
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.2, ease: 'expo.out' }
      );
      
      // Image animation
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: 100, rotateY: -30 },
        { opacity: 1, x: 0, rotateY: 0, duration: 1, delay: 0.4, ease: 'expo.out' }
      );
      
      // Floating particles
      gsap.to('.particle', {
        y: '-=30',
        x: '+=10',
        duration: 3,
        ease: 'sine.inOut',
        stagger: {
          each: 0.5,
          repeat: -1,
          yoyo: true
        }
      });
    }, heroRef);
    
    return () => ctx.revert();
  }, []);

  // Mouse parallax effect for image
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPercent = (clientX / innerWidth - 0.5) * 2;
      const yPercent = (clientY / innerHeight - 0.5) * 2;
      
      gsap.to(imageRef.current, {
        rotateY: xPercent * 5,
        rotateX: -yPercent * 5,
        duration: 0.5,
        ease: 'power2.out'
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full flex items-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-[#ff8800]/10 via-transparent to-transparent opacity-60" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-1 h-1 bg-[#ff8800]/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      {/* Decorative shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-[#ff8800]/20 rounded-full animate-float" />
      <div className="absolute bottom-40 left-1/4 w-16 h-16 bg-[#ff8800]/10 rounded-lg rotate-45" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 border-2 border-[#ff8800]/10 rounded-full" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div ref={contentRef} className="relative z-10 space-y-6">
            {/* Label with typing effect */}
            <div className="hero-label inline-block">
              <span className="text-[#ff8800] font-medium text-lg typing-cursor">
                {typedText}
              </span>
            </div>
            
            {/* Main title */}
            <div className="space-y-2 perspective-1000">
              <h1 className="hero-title-line text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                数据
              </h1>
              <h1 className="hero-title-line text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-gradient">分析师</span>
              </h1>
            </div>
            
            {/* Subtitle */}
            <p className="hero-subtitle text-2xl sm:text-3xl text-[#afafaf] font-light">
              用数据驱动决策
            </p>
            
            {/* Description */}
            <p className="hero-desc text-lg text-[#afafaf] max-w-lg leading-relaxed">
              专注于数据清洗、可视化分析与商业洞察，擅长使用 SQL、Power BI 和 Excel 
              将复杂数据转化为 actionable insights，助力企业优化决策流程。
            </p>
            
            {/* CTA Buttons */}
            <div className="hero-buttons flex flex-wrap gap-4 pt-4">
              <Button 
                onClick={scrollToProjects}
                className="bg-[#ff8800] hover:bg-[#ff9900] text-black font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#ff8800]/30"
              >
                <FileText className="mr-2 w-5 h-5" />
                查看我的作品
              </Button>
              <Button 
                onClick={scrollToContact}
                variant="outline"
                className="border-2 border-[#ff8800] text-[#ff8800] hover:bg-[#ff8800] hover:text-black font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105"
              >
                <Mail className="mr-2 w-5 h-5" />
                联系我
              </Button>
            </div>
            
            {/* Stats */}
            <div className="hero-buttons flex gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#ff8800]">10万+</div>
                <div className="text-sm text-[#afafaf]">数据处理量</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#ff8800]">85%+</div>
                <div className="text-sm text-[#afafaf]">预警准确率</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#ff8800]">2</div>
                <div className="text-sm text-[#afafaf]">实习经历</div>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div 
              ref={imageRef}
              className="relative card-3d"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Glow effect behind image */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#ff8800]/20 to-[#ffaa44]/20 rounded-3xl blur-2xl opacity-60" />
              
              {/* Main image */}
              <div className="relative w-[300px] h-[400px] sm:w-[400px] sm:h-[533px] lg:w-[450px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="/hero-portrait.jpg" 
                  alt="谢佳佳"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/60 via-transparent to-transparent" />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-[#1a1a1a] border border-[#ff8800]/30 rounded-2xl px-6 py-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-white font-medium">求职中</span>
                </div>
              </div>
              
              {/* Tech stack badges */}
              <div className="absolute -top-4 -right-4 flex flex-col gap-2">
                <div className="bg-[#1a1a1a] border border-[#ff8800]/30 rounded-full px-4 py-2 text-sm text-[#ff8800]">
                  SQL
                </div>
                <div className="bg-[#1a1a1a] border border-[#ff8800]/30 rounded-full px-4 py-2 text-sm text-[#ff8800]">
                  Power BI
                </div>
                <div className="bg-[#1a1a1a] border border-[#ff8800]/30 rounded-full px-4 py-2 text-sm text-[#ff8800]">
                  Excel
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-[#ff8800]" />
      </div>
    </section>
  );
};

export default Hero;
