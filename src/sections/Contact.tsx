import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Phone,
    label: '电话',
    value: '17278794096',
    href: 'tel:17278794096'
  },
  {
    icon: Mail,
    label: '邮箱',
    value: '1502295320@qq.com',
    href: 'mailto:1502295320@qq.com'
  },
  {
    icon: MapPin,
    label: '位置',
    value: '广州，广东',
    href: '#'
  }
];

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      const headerTrigger = ScrollTrigger.create({
        trigger: '.contact-header',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.contact-label',
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }
          );
          
          gsap.fromTo('.contact-title span',
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.03, ease: 'expo.out', delay: 0.1 }
          );
          
          gsap.fromTo('.contact-desc',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', delay: 0.4 }
          );
        },
        once: true
      });
      triggersRef.current.push(headerTrigger);
      
      // Contact info animation
      const infoTrigger = ScrollTrigger.create({
        trigger: '.contact-info',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.contact-info-item',
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'expo.out' }
          );
        },
        once: true
      });
      triggersRef.current.push(infoTrigger);
      
      // Form animation
      const formTrigger = ScrollTrigger.create({
        trigger: '.contact-form',
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo('.contact-form',
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' }
          );
          
          gsap.fromTo('.form-field',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, delay: 0.2, ease: 'expo.out' }
          );
        },
        once: true
      });
      triggersRef.current.push(formTrigger);
    }, sectionRef);
    
    return () => {
      triggersRef.current.forEach(trigger => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset submitted state after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className="relative py-24 lg:py-32 w-full"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ff8800]/30 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="contact-header text-center mb-16">
          <div className="contact-label inline-flex items-center gap-2 px-4 py-2 bg-[#ff8800]/10 rounded-full mb-6">
            <MessageSquare className="w-4 h-4 text-[#ff8800]" />
            <span className="text-[#ff8800] font-medium text-sm">联系我</span>
          </div>
          
          <h2 className="contact-title text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            {'让我们开始合作'.split('').map((char, i) => (
              <span key={i} className="inline-block">{char}</span>
            ))}
          </h2>
          
          <p className="contact-desc text-lg text-[#afafaf] max-w-2xl mx-auto">
            有数据分析需求或职业机会？欢迎随时与我联系
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="contact-info space-y-6">
            <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-white/5">
              <h3 className="text-2xl font-bold text-white mb-6">联系方式</h3>
              
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="contact-info-item flex items-center gap-4 p-4 bg-[#242424] rounded-xl border border-white/5 hover:border-[#ff8800]/30 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-[#ff8800]/10 rounded-xl flex items-center justify-center group-hover:bg-[#ff8800]/20 transition-colors">
                      <item.icon className="w-5 h-5 text-[#ff8800]" />
                    </div>
                    <div>
                      <div className="text-[#afafaf] text-sm">{item.label}</div>
                      <div className="text-white font-medium">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
              
              {/* Social links */}
              <div className="mt-8">
                <h4 className="text-white font-semibold mb-4">社交媒体</h4>
                <div className="flex gap-3">
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-[#242424] rounded-xl flex items-center justify-center border border-white/5 hover:border-[#ff8800]/30 hover:bg-[#ff8800]/10 transition-all duration-300 group"
                  >
                    <Linkedin className="w-5 h-5 text-[#afafaf] group-hover:text-[#ff8800] transition-colors" />
                  </a>
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-[#242424] rounded-xl flex items-center justify-center border border-white/5 hover:border-[#ff8800]/30 hover:bg-[#ff8800]/10 transition-all duration-300 group"
                  >
                    <Github className="w-5 h-5 text-[#afafaf] group-hover:text-[#ff8800] transition-colors" />
                  </a>
                  <a 
                    href="#" 
                    className="w-12 h-12 bg-[#242424] rounded-xl flex items-center justify-center border border-white/5 hover:border-[#ff8800]/30 hover:bg-[#ff8800]/10 transition-all duration-300 group"
                  >
                    <Mail className="w-5 h-5 text-[#afafaf] group-hover:text-[#ff8800] transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="contact-form">
            <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-white/5">
              <h3 className="text-2xl font-bold text-white mb-6">发送消息</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-field">
                  <label className="block text-[#afafaf] text-sm mb-2">姓名</label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="请输入您的姓名"
                    required
                    className="bg-[#242424] border-white/10 text-white placeholder:text-[#afafaf]/50 focus:border-[#ff8800] focus:ring-[#ff8800]/20 rounded-xl h-12"
                  />
                </div>
                
                <div className="form-field">
                  <label className="block text-[#afafaf] text-sm mb-2">邮箱</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="请输入您的邮箱"
                    required
                    className="bg-[#242424] border-white/10 text-white placeholder:text-[#afafaf]/50 focus:border-[#ff8800] focus:ring-[#ff8800]/20 rounded-xl h-12"
                  />
                </div>
                
                <div className="form-field">
                  <label className="block text-[#afafaf] text-sm mb-2">消息</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="请输入您想要说的话..."
                    required
                    rows={5}
                    className="bg-[#242424] border-white/10 text-white placeholder:text-[#afafaf]/50 focus:border-[#ff8800] focus:ring-[#ff8800]/20 rounded-xl resize-none"
                  />
                </div>
                
                <div className="form-field pt-2">
                  <Button
                    type="submit"
                    disabled={isSubmitting || submitted}
                    className={`w-full h-12 rounded-full font-semibold text-lg transition-all duration-300 ${
                      submitted 
                        ? 'bg-green-500 hover:bg-green-500' 
                        : 'bg-[#ff8800] hover:bg-[#ff9900] hover:shadow-lg hover:shadow-[#ff8800]/30'
                    } text-black`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        发送中...
                      </span>
                    ) : submitted ? (
                      <span className="flex items-center gap-2">
                        发送成功！
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        发送消息
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
