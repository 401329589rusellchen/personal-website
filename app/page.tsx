'use client'; // 告诉 Next.js 这是一个客户端组件

import React, { useState, useEffect } from 'react';
import { 
  User, Briefcase, GraduationCap, Share2, MessageSquare, CheckCircle, 
  ArrowRight, MapPin, Mail, ExternalLink, Award, Video, Smartphone, 
  Globe, Database, Cpu, Layers, Zap
} from 'lucide-react';

// 社交媒体数据（未来可通过脚本更新此数组）
const SOCIAL_MEDIA_WORKS = [
  {
    id: 1769180818,
    platform: 'XiaoHongShu',
    title: '2026心理咨询师备考技巧',
    cover: 'http://sns-webpic-qc.xhscdn.com/202601232306/bd903305f44c8d482afb011be0531dcd/spectrum/1040g34o31r55pljh721g5o2ffd609bi7ihiiobo!nd_dft_wgth_jpg_3',
    link: 'https://www.xiaohongshu.com/discovery/item/6961c72a000000001a032bc2?source=webshare&xhsshare=pc_web&xsec_token=ABNtGJVx3bwXfLDLY8e_oCe11T8XYL_b04ztDK8NoQpCA=&xsec_source=pc_share',
    views: 'New'
  },
  {
    id: 1,
    platform: '小红书',
    title: '从建筑师到产品经理：我的35岁转型之路',
    cover: 'https://images.unsplash.com/photo-1503387762-592dea58dc41?q=80&w=800&auto=format&fit=crop',
    link: '#',
    views: '2.5k'
  },
  {
    id: 2,
    platform: '抖音',
    title: 'AI工具实战：如何自动化记录短视频爆款文案',
    cover: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop',
    link: '#',
    views: '8.2k'
  },
  {
    id: 3,
    platform: 'Bilibili',
    title: '产品经理必看：PMP思维在实际项目中的应用',
    cover: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    link: '#',
    views: '1.1k'
  }
];

export default function Home() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'experience', 'education', 'social', 'services'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-300 flex font-sans selection:bg-blue-500/30 selection:text-white relative overflow-x-hidden">
      
      {/* 科技感背景装饰 */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-900/[0.04] bg-[bottom_1px_center] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
      </div>

      {/* 侧边导航栏 */}
      <aside className="fixed left-0 top-0 h-screen w-72 bg-[#0d1117]/80 backdrop-blur-xl border-r border-white/5 p-10 hidden lg:flex flex-col justify-between z-50">
        <div>
          <div className="mb-12 group cursor-pointer">
            <h1 className="text-2xl font-black tracking-tighter text-white italic group-hover:text-blue-500 transition-colors">CW.CORE</h1>
            <p className="text-[10px] text-blue-500/70 uppercase tracking-[0.2em] mt-1 font-bold">Systems Architect</p>
          </div>
          
          <nav>
            <ul className="space-y-3">
              {[
                { id: 'about', label: '核心档案', icon: <User size={18} /> },
                { id: 'experience', label: '部署实战', icon: <Cpu size={18} /> },
                { id: 'education', label: '资质基座', icon: <Layers size={18} /> },
                { id: 'social', label: '数字动态', icon: <Share2 size={18} /> },
                { id: 'services', label: '协议咨询', icon: <Zap size={18} /> },
              ].map((item) => (
                <li key={item.id}>
                  <a 
                    href={`#${item.id}`}
                    className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300 group ${
                      activeSection === item.id 
                      ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
                      : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <span className={activeSection === item.id ? 'text-blue-400' : 'group-hover:text-blue-400 transition-colors'}>
                      {item.icon}
                    </span>
                    <span className="font-bold text-sm tracking-wide">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-4 pt-8 border-t border-white/5">
          <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
            <MapPin size={14} className="text-blue-600" />
            <span>HZ / CHINA</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
            <Mail size={14} className="text-blue-600" />
            <span>401329589@qq.com</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
            <Smartphone size={14} className="text-blue-600" />
            <span>150-6816-0886</span>
          </div>
        </div>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 lg:ml-72 relative z-10">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
          
          {/* Hero Section */}
          <section id="about" className="mb-32 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="flex flex-col-reverse md:flex-row gap-16 items-center md:items-start">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 py-1 px-3 bg-blue-500/10 border border-blue-500/20 rounded-full mb-8">
                   <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                   <span className="text-[10px] font-black text-blue-400 tracking-widest uppercase">PMP® CERTIFIED / MBA</span>
                </div>
                <h2 className="text-6xl lg:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
                  陈威<br />
                  <span className="text-blue-600 drop-shadow-[0_0_15px_rgba(37,99,235,0.4)]">逻辑重构。</span>
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed max-w-2xl font-medium">
                  35岁。从<strong>浙江大学城市学院建筑系</strong>起步，历经 7 年跨界进化。
                  我是拥有 <strong>MBA</strong> 商业视野与 <strong>PMP</strong> 专业认证的资深产品经理。
                  致力于将建筑学的空间严谨性转化为数字产品的业务逻辑。
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-12">
                  {['PMP#3408455', 'MBA-ZJUT', '软考高级', 'AI自动化', '产品架构'].map(tag => (
                    <span key={tag} className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-[11px] font-black text-slate-300 backdrop-blur-md hover:border-blue-500/50 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* 头像区域 */}
              <div className="w-56 lg:w-72 relative group">
                <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative aspect-square bg-[#0d1117] rounded-[2.2rem] overflow-hidden border-2 border-white/10 shadow-2xl">
                  {/* 使用 public 文件夹下的头像 */}
                  <img 
                    src="/头像.JPG" 
                    alt="陈威" 
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).onerror = null;
                      const parent = (e.target as HTMLImageElement).parentNode;
                      if (parent) {
                        (parent as HTMLElement).innerHTML = '<div class="w-full h-full flex items-center justify-center text-white text-6xl font-black">CW</div>';
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-transparent opacity-60"></div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-600/20 blur-2xl rounded-full"></div>
              </div>
            </div>
          </section>

          {/* 核心实战 Section */}
          <section id="experience" className="mb-32 scroll-mt-20">
            <div className="flex items-center gap-6 mb-16">
              <h3 className="text-2xl font-black tracking-tight text-white uppercase italic">System Deployment / 实战</h3>
              <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
            </div>
            
            <div className="grid gap-10">
              <div className="group relative p-8 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/[0.08] hover:border-blue-500/30 transition-all duration-500">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-1/3">
                    <span className="text-[10px] font-black text-blue-500 px-2 py-1 bg-blue-500/10 rounded border border-blue-500/20">2020 - 2021</span>
                    <h4 className="text-2xl font-black text-white mt-4 group-hover:text-blue-400 transition-colors">AI快数 SaaS</h4>
                    <p className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-[0.2em]">ED-TECH / SCHOOL SYSTEM</p>
                  </div>
                  <div className="lg:w-2/3">
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      主导体育教育 APP 的 0-1 构建。成功让产品进入杭州文澜实验小学等名校，全平台活跃用户突破 <strong>20,000+</strong>。
                    </p>
                    <div className="flex gap-4">
                      <div className="px-4 py-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="block text-xl font-black text-white">2W+</span>
                        <span className="text-[9px] text-slate-500 uppercase font-bold">Active Users</span>
                      </div>
                      <div className="px-4 py-2 bg-black/40 rounded-xl border border-white/5">
                        <span className="block text-xl font-black text-white">B/C/G</span>
                        <span className="text-[9px] text-slate-500 uppercase font-bold">Model Design</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group relative p-8 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/[0.08] hover:border-blue-500/30 transition-all duration-500">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-1/3">
                    <span className="text-[10px] font-black text-blue-500 px-2 py-1 bg-blue-500/10 rounded border border-blue-500/20">2018 - 2020</span>
                    <h4 className="text-2xl font-black text-white mt-4 group-hover:text-blue-400 transition-colors">猫友网电商矩阵</h4>
                    <p className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-[0.2em]">E-COMMERCE / SOCIAL CRM</p>
                  </div>
                  <div className="lg:w-2/3">
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      重构了包含支付结算、信用预授权、会员体系在内的复杂电商中台。首月裂变人数突破 <strong>10,000+</strong>，将业务会员转化率从 1% 直接提升至 <strong>10%</strong>。
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <CheckCircle size={14} className="text-blue-500" />
                        <span>支付宝预授权功能接入，降低 50% 门槛</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <CheckCircle size={14} className="text-blue-500" />
                        <span>单月会员收入贡献超 10W+</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 资质与教育 */}
          <section id="education" className="mb-32 scroll-mt-20">
             <div className="flex items-center gap-6 mb-16">
              <h3 className="text-2xl font-black tracking-tight text-white uppercase italic">Knowledge Base / 资质</h3>
              <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-10 bg-gradient-to-br from-blue-600/20 to-transparent border border-blue-500/20 rounded-[2.5rem] relative group hover:scale-[1.02] transition-transform duration-500 overflow-hidden">
                <Award className="absolute -bottom-4 -right-4 text-blue-500/10 w-40 h-40" />
                <h5 className="text-sm font-black text-blue-500 uppercase tracking-widest mb-2">Credential</h5>
                <h4 className="text-2xl font-black text-white mb-4">PMP® 项目管理认证</h4>
                <p className="text-xs text-slate-500 font-bold">LICENSE: 3408455</p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-blue-400">
                  <ExternalLink size={14} /> 验证认证状态
                </div>
              </div>

              <div className="p-10 bg-white/5 border border-white/10 rounded-[2.5rem] relative group hover:scale-[1.02] transition-transform duration-500 overflow-hidden">
                <GraduationCap className="absolute -bottom-4 -right-4 text-white/5 w-40 h-40" />
                <h5 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-2">Academy</h5>
                <h4 className="text-2xl font-black text-white mb-4">浙江工业大学 · MBA</h4>
                <p className="text-xs text-slate-500 font-bold italic underline underline-offset-4 decoration-white/10">Master of Business Administration</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { label: "架构设计", sub: "AXURE / PRD", icon: <Database size={16} /> },
                { label: "技术视野", tools: "PYTHON / MYSQL", icon: <Cpu size={16} /> },
                { label: "项目管控", tools: "PMP / 软考高项", icon: <CheckCircle size={16} /> },
                { label: "用户心理", tools: "心理咨询资质", icon: <User size={16} /> },
              ].map((s, i) => (
                <div key={i} className="p-6 bg-[#0d1117] border border-white/5 rounded-2xl hover:border-blue-500/40 transition-colors">
                  <div className="text-blue-500 mb-4">{s.icon}</div>
                  <div className="text-xs font-black text-white mb-1">{s.label}</div>
                  <div className="text-[9px] text-slate-600 font-bold tracking-wider">{s.sub || s.tools}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 社交媒体 */}
          <section id="social" className="mb-32 scroll-mt-20">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6">
              <div>
                <h3 className="text-2xl font-black tracking-tight text-white uppercase italic">Digital Pulse / 动态</h3>
                <p className="text-xs text-blue-500/60 mt-2 font-bold tracking-widest">REAL-TIME DATA VIA AI PIPELINE</p>
              </div>
              <button className="px-8 py-3 bg-blue-600 text-white text-[11px] font-black rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-all uppercase tracking-widest">
                Connect on Social
              </button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {SOCIAL_MEDIA_WORKS.map(work => (
                <a key={work.id} href={work.link} className="group relative">
                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 mb-6">
                    <img 
                      src={work.cover} 
                      alt={work.title} 
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-[#0a0c10]/20 to-transparent opacity-80"></div>
                    <div className="absolute top-6 left-6">
                      <span className="px-3 py-1 bg-blue-600/90 text-white text-[9px] font-black rounded-full backdrop-blur-md">
                        {work.platform}
                      </span>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6">
                       <h5 className="text-sm font-bold text-white mb-2 leading-snug group-hover:text-blue-400 transition-colors">
                        {work.title}
                      </h5>
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></div>
                        <span className="text-[9px] text-slate-500 font-black tracking-widest">{work.views} INTERACTS</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* 咨询服务 */}
          <section id="services" className="mb-32 scroll-mt-20">
            <div className="bg-[#0d1117] border border-blue-500/20 rounded-[3.5rem] p-12 lg:p-20 text-white relative overflow-hidden group">
              <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-blue-600/5 blur-[150px] rounded-full group-hover:bg-blue-600/10 transition-all duration-1000"></div>
              
              <div className="relative z-10 text-center md:text-left">
                <h3 className="text-5xl font-black mb-10 leading-none">开放合作协议<br /><span className="text-blue-500 text-3xl">Services & Consulting</span></h3>
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                  {[
                    "建筑人转行产品 1v1 职业咨询", "PMP® / 软考高级 体系化复盘", 
                    "数字化项目(APP/SaaS)全案设计", "职业转型期的心理压力调试", 
                    "MBA 择校背书与申请辅导", "AI 赋能办公流/内容自动化定制"
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-4 py-4 border-b border-white/5 group/item">
                      <div className="w-6 h-6 rounded bg-blue-600/20 flex items-center justify-center text-blue-400 group-hover/item:bg-blue-600 group-hover/item:text-white transition-all">
                        <CheckCircle size={14} />
                      </div>
                      <span className="text-sm font-bold text-slate-400 group-hover/item:text-white transition-colors">{s}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <button className="w-full md:w-auto px-12 py-5 bg-white text-black rounded-2xl font-black hover:bg-blue-500 hover:text-white transition-all hover:scale-[1.05] shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    INITIALIZE CONTACT
                  </button>
                </div>
              </div>
            </div>
          </section>

          <footer className="pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-50">
            <div className="text-center md:text-left">
              <h1 className="text-xl font-black tracking-tighter text-white">CW.CORE</h1>
              <p className="text-[9px] text-blue-500 font-bold uppercase tracking-[0.3em] mt-1">Engineering Value since 2014</p>
            </div>
            <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest">
              © 2026 CHEN WEI / PROTOTYPE v2.1.0 / ZHIPU AI & TRAE
            </p>
          </footer>

        </div>
      </main>
    </div>
  );
}