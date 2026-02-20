import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {

  Github, 
  Linkedin, 
  Code2, 
  Cpu, 
  Layout, 
  Database, 
  Video,
  Film,
  Layers,
  Terminal,
  MapPin,
  ArrowUpRight,
  Instagram,
  GraduationCap,
  X,
  CheckCircle2,
  Sparkles,
  Layers3,
  ExternalLink,
  Award
} from 'lucide-react';

// --- DATA ---
const PROFILE = {
  name: "Aneesh Kumar S",
  role: "Software Engineer & Multimedia Specialist",
  tagline: "Bridging the gap between intelligent systems and cinematic storytelling.",
  skills: {
    engineering: [
      { name: 'Machine Learning', level: 'Advanced', icon: <Cpu size={16}/> },
      { name: 'Python , JavaScript , Java , HTML , SQL', level: 'Expert', icon: <Terminal size={16}/> },
      { name: 'Full-Stack Web / Application', level: 'Advanced', icon: <Code2 size={16}/> },
      { name: 'Database Architecture', level: 'Intermediate', icon: <Database size={16}/> }
    ],
    creative: [
      { name: 'Video Editing / VFX', level: 'Expert', icon: <Film size={16}/> },
      { name: 'Videography', level: 'Professional', icon: <Video size={16}/> },
      { name: 'UI / UX Design', level: 'Advanced', icon: <Layout size={16}/> },
      { name: 'Digital Strategy', level: 'Advanced', icon: <Layers size={16}/> }
    ]
  },
  projects: [
    { 
      id: "pharmago",
      title: "PharmaGo", 
      type: "Healthcare Logistics", 
      github: "https://github.com/aneesh194/PharmaGo-Medicine-ordering-app", // Replace with your link
      desc: "An end-to-end pharmaceutical delivery management system with real-time tracking.",
      tags: ["React Native", "Node.js", "Firebase"],
      fullDesc: "PharmaGo is a robust pharmaceutical delivery application designed to streamline the supply chain between pharmacies and patients. It ensures that life-saving medications reach users through a verified, temperature-sensitive logistics network while maintaining strict prescription compliance.",
      features: [
        "Prescription upload and digital verification system",
        "Real-time GPS tracking for active medical deliveries",
        "Automated inventory management for partner pharmacies",
        "Encrypted patient health records (PHR) storage",
        "Smart reminders for medicine refills"
      ],
      innovations: [
        "First-mile to last-mile medical tracking for safety",
        "Integrated AI for verifying handwritten prescriptions",
        "User interface designed for elderly accessibility"
      ],
      stack: ["React Native", "Node.js", "Express", "Firebase", "Google Maps API"]
    },
    { 
      id: "jobconnect",
      title: "JobConnect", 
      type: "Enterprise Solution", 
      github: "https://github.com/aneesh194/JobConnect-fullstack-application", // Replace with your link
      desc: "A marketplace platform connecting local vendors with talent using automated matching logic.",
      tags: ["Flask", "MySQL", "Scalable UI"],
      fullDesc: "JobConnect is a web-based platform designed to connect small local vendors (department stores, fruit shops, gas stations, salons, etc.) with nearby job seekers. The goal is to simplify hiring for small businesses while providing quick employment opportunities for local workers through an easy-to-use digital solution.",
      features: [
        "Vendor job posting with role, salary, and location",
        "Category and location-based filtering",
        "Simple and intuitive job application flow",
        "Admin dashboard for listing management",
        "Secure form handling and backend validation"
      ],
      innovations: [
        "Focused specifically on unorganized and small-scale businesses",
        "Minimal learning curve for non-technical users",
        "Local-first hiring approach to reduce community unemployment"
      ],
      stack: ["HTML", "CSS", "JavaScript", "Flask", "MySQL / SQLite"]
    },
    { 
      id: "trufo",
      title: "Trufo", 
      type: "Consumer App", 
      github: "https://github.com/aneesh194/TURFO-Turf-booking-app", // Replace with your link
      desc: "High-performance turf booking engine with real-time availability and dynamic scheduling.",
      tags: ["Python", "Product Design"],
      fullDesc: "Trufo is a modern turf booking and sports facility management application that allows users to easily book turf slots in real time. It helps turf owners manage bookings efficiently while offering players a seamless scheduling experience.",
      features: [
        "Real-time turf slot booking system",
        "Date and time-based availability checking",
        "User authentication and booking history",
        "Turf owner panel to manage slots and pricing",
        "Automated booking confirmation"
      ],
      innovations: [
        "Eliminates manual booking and phone-based scheduling",
        "Real-time slot updates prevent double bookings",
        "User-centric design: book in under a minute"
      ],
      stack: ["Android (Java/Kotlin)", "Web Version", "Firebase / MySQL", "REST APIs"]
    },
    { 
      id: "medlogic",
      title: "Health Chatbot", 
      type: "AI Research", 
      github: "https://github.com/aneesh194/Healthcare-Chatbot", // Replace with your link
      desc: "NLP-based diagnostic assistant trained to interpret symptoms and suggest clinical pathways.",
      tags: ["ML", "NLP", "HealthTech"],
      fullDesc: "Health Chatbot is a Python-based medical assistant that provides preliminary health guidance by analyzing user-entered symptoms. It uses machine learning to predict possible diseases and recommend appropriate medical departments.",
      features: [
        "Interactive chatbot for symptom input",
        "ML-based disease prediction (Decision Tree)",
        "Doctor and department recommendation system",
        "User-friendly GUI built with Tkinter",
        "Fast and lightweight offline execution"
      ],
      innovations: [
        "Bridges the gap between patients and healthcare access",
        "Instant guidance before hospital visitation",
        "Explainable predictions for medical guidance"
      ],
      stack: ["Python", "Tkinter", "Machine Learning", "CSV Dataset"]
    }
  ]
};

// --- ANIMATION WRAPPERS ---
const Reveal = ({ children, delay = 0.2 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.5, delay, ease: [0.19, 1, 0.22, 1] }}
    >
      {children}
    </motion.div>
  );
};

// --- PROJECT MODAL ---
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 md:px-6 py-12"
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-zinc-900 border border-white/10 w-full max-w-4xl max-h-full overflow-y-auto rounded-3xl shadow-2xl p-6 md:p-10 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#3f3f46 transparent'
        }}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-white/5 rounded-full text-zinc-400 hover:text-white transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="space-y-10">
          <div className="space-y-6">
            <span className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.4em]">{project.type}</span>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-4xl md:text-6xl font-medium tracking-tighter text-white">{project.title}</h2>
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-zinc-200 transition-all self-start md:self-center"
              >
                Visit on Github <Github size={14} />
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map(s => (
                <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-4">
                <h4 className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                   <Layers3 size={14} className="text-zinc-500"/> Project Overview
                </h4>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  {project.fullDesc}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-zinc-500"/> Key Features
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-1.5" />
                      <span className="text-zinc-300 text-[11px] leading-tight">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                <h4 className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <Sparkles size={14} className="text-zinc-500"/> Innovations
                </h4>
                <div className="space-y-4">
                  {project.innovations.map((n, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-zinc-300 text-[11px] font-medium leading-tight italic">"{n}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- SECTIONS ---
const Nav = ({ activeTab, setActiveTab }) => (
  <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-center pointer-events-none">
    <div className="flex items-center gap-1.5 p-1 bg-zinc-900/80 backdrop-blur-2xl border border-white/10 rounded-full pointer-events-auto shadow-2xl">
      {['home', 'about', 'work', 'certificates', 'contact'].map((item) => (
        <button
          key={item}
          onClick={() => setActiveTab(item)}
          className={`px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-widest transition-all duration-300 ${
            activeTab === item ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  </nav>
);

const Home = ({ onNavigate }) => (
  <section className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden">
    <div className="max-w-7xl mx-auto w-full">
      <div className="max-w-4xl space-y-6">
        <Reveal delay={0.1}>
          <h1 className="text-5xl md:text-8xl font-medium tracking-tighter leading-[0.95] text-white">
            Engineering <br />
            <span className="text-zinc-500 italic">Visual Intelligence.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed font-light max-w-2xl">
            I am <span className="text-white font-normal">Aneesh Kumar S</span>, a developer and visual artist specialized 
            in crafting intelligent digital products and high-fidelity video narratives.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex items-center gap-6 pt-2">
            <button 
              onClick={() => onNavigate('work')}
              className="group flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-zinc-200 transition-all"
            >
              View Work
            </button>
          </div>
        </Reveal>
      </div>
    </div>

    {/* 🔥 FLOATING IMAGE */}
    <img
  src="/profile.png"
  alt="Aneesh"
  className="
    absolute
    right-[3%]
    bottom-[-20%]
    h-[110vh]
    object-cover
    object-top
    scale-100
    grayscale contrast-80 brightness-95
    drop-shadow-[0_0_60px_rgba(255,255,255,0.15)]
    hidden md:block
  "
/>

  </section>
);

const About = () => (
  <section className="pt-24 pb-16 px-6">
    <div className="max-w-7xl mx-auto">
      <Reveal delay={0.1}>
        <div className="mb-10">
          <span className="text-zinc-500 font-mono text-[9px] uppercase tracking-[0.4em] mb-2 block">// Profile</span>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white">Expertise & Background</h2>
        </div>
      </Reveal>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal delay={0.2}>
            <div className="space-y-4">
              <h4 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest border-b border-zinc-800 pb-2">Software Engineering</h4>
              <div className="space-y-4">
                {PROFILE.skills.engineering.map((skill, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-600 group-hover:text-white transition-colors">{skill.icon}</span>
                      <span className="text-zinc-300 text-xs font-medium">{skill.name}</span>
                    </div>
                    <span className="text-zinc-600 text-[9px] uppercase tracking-tighter">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="space-y-4">
              <h4 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest border-b border-zinc-800 pb-2">Creative Direction</h4>
              <div className="space-y-4">
                {PROFILE.skills.creative.map((skill, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-600 group-hover:text-white transition-colors">{skill.icon}</span>
                      <span className="text-zinc-300 text-xs font-medium">{skill.name}</span>
                    </div>
                    <span className="text-zinc-600 text-[9px] uppercase tracking-tighter">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <Reveal delay={0.4}>
            <div className="p-6 bg-zinc-900 rounded-xl border border-white/5 space-y-3">
              <GraduationCap size={16} className="text-zinc-500" />
              <h3 className="text-white font-semibold uppercase tracking-wider text-[10px]">Academic Foundation</h3>
              <div className="space-y-4 pt-1">
                <div>
                  <p className="text-white text-xs font-medium">B.Sc. AIML (2024 — 2027)</p>
                  <p className="text-zinc-500 text-[11px] font-light">Sri Krishna Arts & Science College</p>
                  <div className="mt-1"><span className="text-zinc-400 text-[9px] font-mono bg-white/5 px-2 py-0.5 rounded">CGPA 7.8</span></div>
                </div>
                <div className="pt-3 border-t border-white/5">
                  <p className="text-white text-xs font-medium">Higher Secondary (2022 — 2024)</p>
                  <p className="text-zinc-500 text-[11px] font-light">PKD Matriculation School</p>
                  <div className="mt-1"><span className="text-zinc-400 text-[9px] font-mono bg-white/5 px-2 py-0.5 rounded">Score 79.8%</span></div>
                </div>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={0.5}>
            <div className="px-2 space-y-2">
              <p className="text-zinc-600 text-[8px] uppercase tracking-[0.3em] font-bold">Current Base</p>
              <p className="text-zinc-300 text-xs flex items-center gap-2"><MapPin size={14} className="text-zinc-500"/> Coimbatore, Tamil Nadu</p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

const Work = ({ onSelectProject }) => (
  <section className="pt-24 pb-16 px-6 bg-zinc-950/50">
    <div className="max-w-7xl mx-auto">
      <Reveal delay={0.1}>
        <div className="mb-10">
          <span className="text-zinc-500 font-mono text-[9px] uppercase tracking-[0.4em] mb-2 block">// Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white">Selected Case Studies</h2>
        </div>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROFILE.projects.map((project, i) => (
          <Reveal key={i} delay={0.1 + (i * 0.1)}>
            <motion.div 
              whileHover={{ y: -5 }}
              onClick={() => onSelectProject(project)}
              className="group block p-6 bg-zinc-900 border border-white/5 rounded-xl cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-zinc-500 font-mono text-[8px] uppercase tracking-widest">{project.type}</span>
                  <ArrowUpRight size={14} className="text-zinc-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-medium text-white">{project.title}</h3>
                <p className="text-zinc-400 font-light text-xs leading-relaxed line-clamp-2">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[8px] uppercase font-bold text-zinc-500 border border-zinc-800 px-1.5 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Certificates = () => (
  <section className="min-h-[80vh] pt-32 pb-16 px-6 flex flex-col items-center justify-center">
    <div className="max-w-4xl mx-auto text-center space-y-8">
      <Reveal delay={0.1}>
        <div className="inline-flex p-4 rounded-full bg-white/5 border border-white/10 mb-6">
          <Award className="text-zinc-400" size={32} />
        </div>
        <span className="text-zinc-500 font-mono text-[9px] uppercase tracking-[0.4em] block mb-2">Verified Credentials</span>
        <h2 className="text-4xl md:text-7xl font-medium tracking-tighter text-white leading-tight">
          Professional <br /> <span className="text-zinc-500 italic">Certifications.</span>
        </h2>
      </Reveal>
      
      <Reveal delay={0.2}>
        <div className="space-y-8 max-w-xl mx-auto">
          <p className="text-zinc-400 text-sm md:text-lg font-light leading-relaxed">
            I have consistently upgraded my skills through industry-recognized programs. Go check my certificates to view my verified expertise in AI, ML, and Multimedia engineering.
          </p>
          
          <div className="pt-4 flex flex-col items-center gap-6">
            <a 
              href="https://drive.google.com/drive/folders/14nz7A0rDn0eiPNzlV-1XwJYxHSjJrzUf?usp=sharing" // Replace with your actual Google Drive Link
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative flex items-center gap-4 px-10 py-5 bg-white text-black rounded-full font-black text-[11px] uppercase tracking-[0.2em] hover:scale-105 transition-all duration-500 shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
            >
              Open Certificate Vault <ExternalLink size={16} />
            </a>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 opacity-40 grayscale pt-10">
              <div className="flex items-center gap-2"><Code2 size={16} /><span className="text-[10px] font-bold uppercase tracking-widest">Full-Stack</span></div>
              <div className="flex items-center gap-2"><Cpu size={16} /><span className="text-[10px] font-bold uppercase tracking-widest">AI & ML</span></div>
              <div className="flex items-center gap-2"><Film size={16} /><span className="text-[10px] font-bold uppercase tracking-widest">Multimedia</span></div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

const Contact = () => (
  <section className="pt-24 pb-16 px-6 border-t border-white/5">
    <div className="max-w-4xl mx-auto text-center space-y-10">
      <Reveal delay={0.1}>
        <h2 className="text-4xl md:text-7xl font-medium tracking-tighter text-white leading-tight">
          Let's build <br /> something <span className="text-zinc-500 italic">impactful.</span>
        </h2>
      </Reveal>
      
      <Reveal delay={0.2}>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-6">
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=aneeshkumar194@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="group flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full"
>
  aneeshkumar194@gmail.com <ArrowUpRight size={14} />
</a>

          <div className="flex items-center gap-5">
  <a href="https://www.instagram.com/_.aneeshh__?igsh=MXBwdmpkZ3lpMGtsYw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
    <Instagram size={20} className="text-zinc-500 hover:text-white transition-colors" />
  </a>

  <a href="https://linkedin.com/in/aneesh-kumar194" target="_blank" rel="noopener noreferrer">
    <Linkedin size={20} className="text-zinc-500 hover:text-white transition-colors" />
  </a>

  <a href="https://github.com/aneesh194" target="_blank" rel="noopener noreferrer">
    <Github size={20} className="text-zinc-500 hover:text-white transition-colors" />
  </a>
</div>

        </div>
      </Reveal>
      
      <Reveal delay={0.3}>
        <div className="pt-16 flex flex-col items-center gap-4">
          <p className="text-zinc-600 font-mono text-[9px] uppercase tracking-[0.5em]">Based in Coimbatore • Open for Collaborations</p>
          <div className="w-[1px] h-12 bg-zinc-800" />
        </div>
      </Reveal>
    </div>
  </section>
);

// --- MAIN APP ---
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const renderContent = () => {
    switch(activeTab) {
      case 'home': return <Home onNavigate={setActiveTab} />;
      case 'about': return <About />;
      case 'work': return <Work onSelectProject={setSelectedProject} />;
      case 'certificates': return <Certificates />;
      case 'contact': return <Contact />;
      default: return <Home onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="bg-black text-white font-sans selection:bg-white selection:text-black min-h-screen overflow-x-hidden">
      <AnimatePresence>
        {loading ? (
          <motion.div 
            key="loader"
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-4">
              <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: "120px" }} 
                className="h-[1px] bg-white" 
              />
              <p className="text-[10px] font-mono tracking-[0.6em] uppercase text-zinc-500">ANEESH KUMAR</p>
            </div>
          </motion.div>
        ) : (
          <div className="relative">
            <Nav activeTab={activeTab} setActiveTab={setActiveTab} />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 5, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -5, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence>
              {selectedProject && (
                <ProjectModal 
                  project={selectedProject} 
                  onClose={() => setSelectedProject(null)} 
                />
              )}
            </AnimatePresence>
            
            <footer className="py-10 px-6 flex justify-center border-t border-white/5">
              <p className="text-zinc-600 text-[8px] uppercase tracking-[0.3em]">© 2026 ANEESH KUMAR S. ALL RIGHTS RESERVED.</p>
            </footer>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}