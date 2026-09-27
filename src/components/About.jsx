import React from 'react';
import { 
  Bot, 
  Palette, 
  Database, 
  Sparkles, 
  GraduationCap, 
  MapPin
} from 'lucide-react';
import { personalInfo, educationData } from '../data/portfolioData';
import { sound } from '../utils/sound';
import PopUpCard from './PopUpCard';
import AnimatedSection from './AnimatedSection';

export default function About() {
  const pillars = [
    {
      icon: <Bot className="w-5 h-5 text-indigo-400" />,
      title: "Machine Learning & AI",
      desc: "Developing predictive classification pipelines, statistical models, and data-driven systems using Python and Scikit-Learn.",
      glow: "purple"
    },
    {
      icon: <Palette className="w-5 h-5 text-sky-400" />,
      title: "GUI Architecture & Design",
      desc: "Architecting modern graphical user interfaces, design systems, and vector assets in Figma and Adobe Photoshop.",
      glow: "cyan"
    },
    {
      icon: <Database className="w-5 h-5 text-teal-400" />,
      title: "Data Science & Analytics",
      desc: "Executing thorough exploratory data analysis (EDA), StandardScaler normalization, and correlation heatmaps.",
      glow: "emerald"
    },
    {
      icon: <Sparkles className="w-5 h-5 text-violet-400" />,
      title: "Mobile & Full-Stack Apps",
      desc: "Building cross-platform mobile and web applications with Flutter, React Native, and React 19 backed by Firebase.",
      glow: "pink"
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection direction="pop" className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-mono mb-2">
            // Profile & Background
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Academic Background & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-teal-300">Engineering Philosophy</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full mb-4"></div>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base font-light">
            Artificial Intelligence & Data Science student specializing in GUI architecture, modern user experiences, and cross-platform applications.
          </p>
        </AnimatedSection>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Bio card with PopUpCard */}
          <div className="lg:col-span-7 h-full">
            <PopUpCard delay={0.1} glowColor="cyan" className="h-full">
              <div className="relative group/bio h-full flex flex-col justify-between p-8 sm:p-9 rounded-3xl bg-gradient-to-b from-[#111628]/95 via-[#0e1322]/95 to-[#0b0f19]/98 border border-slate-800/80 hover:border-indigo-500/50 shadow-xl backdrop-blur-xl overflow-hidden transition-[border-color,box-shadow] duration-300">
                {/* Top specular glow line */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent pointer-events-none z-10 opacity-70 group-hover/bio:opacity-100 transition-opacity" />

                {/* Ambient corner glow */}
                <div className="absolute -top-16 -right-16 w-44 h-44 bg-indigo-600/10 group-hover/bio:bg-sky-500/10 rounded-full blur-2xl pointer-events-none transition-all duration-500" />

                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-sky-500 to-teal-400 flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-indigo-600/20 border border-white/20">
                      {personalInfo.initials}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white tracking-tight">
                        {personalInfo.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-300 font-mono mt-1">
                        <MapPin className="w-3.5 h-3.5 text-sky-400" />
                        <span>{personalInfo.location}</span>
                        <span className="text-slate-600">•</span>
                        <span>{personalInfo.timezone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                    {personalInfo.bio.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* Quick Domain Badges */}
                <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap gap-2">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-indigo-950/40 text-indigo-300 border border-indigo-800/40">
                    #ArtificialIntelligence
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-sky-950/40 text-sky-300 border border-sky-800/40">
                    #DataScience
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-slate-900/60 text-slate-300 border border-slate-700/50">
                    #GUIDesign
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-slate-900/60 text-slate-300 border border-slate-700/50">
                    #GraphicsDesign
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-emerald-950/40 text-emerald-300 border border-emerald-800/40">
                    #MachineLearning
                  </span>
                </div>
              </div>
            </PopUpCard>
          </div>

          {/* Right: Pillars & Education Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* 4 Pillars with Staggered Pop-Up */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((item, idx) => (
                <PopUpCard 
                  key={idx} 
                  index={idx} 
                  delay={0.15 + idx * 0.08} 
                  glowColor={item.glow}
                  className="h-full"
                >
                  <div 
                    onMouseEnter={() => sound.hover()}
                    className="relative group/pillar h-full p-5 rounded-2xl bg-gradient-to-b from-[#111628]/90 via-[#0e1322]/90 to-[#0b0f19]/95 border border-slate-800/80 hover:border-sky-400/50 shadow-md backdrop-blur-md flex flex-col justify-between overflow-hidden transition-[border-color,box-shadow] duration-300"
                  >
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/30 to-transparent" />
                    <div>
                      <div className="mb-3 p-2.5 rounded-xl bg-white/[0.04] w-fit border border-white/10 group-hover/pillar:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <h4 className="text-white font-bold text-sm mb-1.5">{item.title}</h4>
                      <p className="text-slate-300 text-xs leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                </PopUpCard>
              ))}
            </div>

            {/* Education Pop-Up Card */}
            {educationData.map((edu, idx) => (
              <PopUpCard key={idx} delay={0.45} glowColor="cyan" className="w-full">
                <div 
                  className="relative group/edu p-6 sm:p-7 rounded-3xl bg-gradient-to-b from-[#111628]/95 via-[#0e1322]/95 to-[#0b0f19]/98 border border-slate-800/80 hover:border-sky-400/50 shadow-xl backdrop-blur-xl overflow-hidden transition-[border-color,box-shadow] duration-300"
                >
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400/40 to-transparent pointer-events-none opacity-70 group-hover/edu:opacity-100 transition-opacity" />
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 rounded-2xl bg-sky-950/40 border border-sky-800/40 text-sky-300 shrink-0 shadow-md">
                      <GraduationCap className="w-6 h-6 text-sky-400" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-sky-400 uppercase tracking-wider font-semibold">
                        {edu.period}
                      </span>
                      <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-indigo-300 font-medium mb-2.5">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-slate-300 leading-relaxed font-light">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                </div>
              </PopUpCard>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}
