import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, Mail, ExternalLink, Code, Database, 
  Smartphone, User, FileText, Menu, X, Layout, Server, Download, Globe,
  Facebook, Linkedin, Instagram, Phone
} from 'lucide-react';

// --- 1. TYPEWRITER ANIMATION ---
const Typewriter = ({ text, delay = 100 }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timeout = setTimeout(() => {
      if (!isDeleting && currentIndex < text.length) {
        setCurrentText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      } else if (isDeleting && currentIndex > 0) {
        setCurrentText(prev => prev.slice(0, -1));
        setCurrentIndex(prev => prev - 1);
      } else if (!isDeleting && currentIndex === text.length) {
        setIsPaused(true);
        setTimeout(() => { setIsPaused(false); setIsDeleting(true); }, 2000);
      } else if (isDeleting && currentIndex === 0) {
        setIsPaused(true);
        setIsDeleting(false);
        setTimeout(() => setIsPaused(false), 500);
      }
    }, isDeleting ? delay / 2 : delay);
    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting, isPaused, text, delay]);

  return <span>{currentText}</span>;
};

// --- 2. UPDATED SKILL BAR WITH LOGOS ---
const SkillBar = ({ name, level, logo }) => {
  const [width, setWidth] = useState(0);
  const [count, setCount] = useState(0);
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth((level / 5) * 100);
          let start = 0;
          const duration = 1500;
          const stepTime = Math.abs(Math.floor(duration / level));
          const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= level) clearInterval(timer);
          }, stepTime);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={barRef} className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-3">
          {/* LOGO ADDED HERE */}
          <div className="w-8 h-8 bg-slate-800 rounded-lg p-1.5 flex items-center justify-center border border-white/5">
            <img src={logo} alt={name} className="w-full h-full object-contain" />
          </div>
          <span className="text-sm font-bold text-slate-200 tracking-wide">{name}</span>
        </div>
        <span className="text-xs text-cyan-400 font-mono font-bold">{count}/5</span>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full transition-all duration-[1500ms] ease-out shadow-[0_0_12px_rgba(34,211,238,0.4)] relative" 
          style={{ width: `${width}%` }}
        >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [skillsRefreshKey, setSkillsRefreshKey] = useState(0);

  const profile = {
    name: "Ian Sanchez",
    age: 21,
    role: "Computer Science Major",
    school: "Andres Bonifacio College",
    tagline: "Building scalable web applications & AI solutions.",
    location: "Philippines"
  };

  const projects = [
    {
      title: "Ping! Advance Attendance",
      desc: "QR-based tracking system with mobile app integration.",
      tech: ["PHP", "JS", "Kotlin", "Bootstrap", "SQL"],
      category: "System",
      image: "https://placehold.co/600x400/1e293b/00f2ff?text=Ping!+System" 
    },
    {
      title: "School Chatbot Assistant",
      desc: "AI-powered knowledge base for student inquiries.",
      tech: ["API", "PHP", "JS", "SQL", "Bootstrap"],
      category: "AI / Bot",
      image: "https://placehold.co/600x400/1e293b/00f2ff?text=School+Chatbot" 
    }
  ];

  // --- UPDATED SKILL DATA WITH LOGO URLS ---
  const skillCategories = [
    {
      title: "Web Development",
      icon: <Layout className="w-6 h-6 text-cyan-400" />,
      skills: [
        { name: "PHP", level: 5, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
        { name: "Python", level: 5, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "Ruby", level: 4, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg" },
        { name: "C#", level: 4, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
        { name: "Go", level: 3, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" },
      ]
    },
    {
      title: "Mobile Dev",
      icon: <Smartphone className="w-6 h-6 text-purple-400" />,
      skills: [ 
        { name: "Kotlin", level: 5, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
        { name: "Swift", level: 4, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg" } 
      ]
    },
    {
      title: "Web Design",
      icon: <Code className="w-6 h-6 text-pink-400" />,
      skills: [ 
        { name: "HTML/CSS", level: 5, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "JavaScript", level: 5, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "React.js", level: 5, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Tailwind", level: 4, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "Bootstrap", level: 5, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" } 
      ]
    },
    {
      title: "Databases",
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      skills: [ 
        { name: "MySQL", level: 5, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        { name: "Firebase", level: 4, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
        { name: "MongoDB", level: 4, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" } 
      ]
    }
  ];

  const navItems = ['About', 'Projects', 'Skills', 'Contact', 'My Website', 'Resume'];

  const handleNavClick = (item) => {
    if (item === 'Skills') setSkillsRefreshKey(prev => prev + 1);
    setIsMenuOpen(false); 
  };

  return (
    <div className="bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-4xl font-bold tracking-tighter text-cyan-400 neon-glow">Portfolio</div>
          <div className="hidden md:flex gap-8 font-medium text-sm">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={() => handleNavClick(item)} className="hover:text-cyan-400 transition-colors uppercase tracking-widest cursor-pointer">
                {item}
              </a>
            ))}
          </div>
          <button className="md:hidden text-cyan-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-[#0a0f1e] border-b border-white/10 p-4 space-y-4">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={() => handleNavClick(item)} className="block text-center py-2 hover:text-cyan-400 border border-white/5 rounded-lg cursor-pointer">
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* --- 1. ABOUT PAGE --- */}
      <section id="about" className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
            <div className="relative bg-[#0f172a] p-2 rounded-2xl border border-white/10">
              <img src="/profile.png" alt="Profile" className="w-full h-[400px] object-cover rounded-xl transition-all duration-500" />
            </div>
          </div>
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-2">
              <span className="text-cyan-400 neon-glow">
                <Typewriter text="Ian Sanchez" delay={150} />
                <span className="animate-pulse">_</span>
              </span>
            </h1>
            <h2 className="text-2xl text-slate-400 font-light">{profile.tagline}</h2>
            <div className="space-y-4 bg-[#0f172a]/50 p-6 rounded-xl border border-white/5 mt-8">
              <div className="flex justify-between border-b border-white/5 pb-2"><span className="text-slate-400">Age</span><span className="font-mono text-cyan-400">{profile.age} Years Old</span></div>
              <div className="flex justify-between border-b border-white/5 pb-2"><span className="text-slate-400">Major</span><span className="font-mono text-cyan-400">{profile.role}</span></div>
              <div className="flex justify-between border-b border-white/5 pb-2"><span className="text-slate-400">Education</span><span className="font-mono text-cyan-400 text-right">{profile.school}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Location</span><span className="font-mono text-cyan-400">{profile.location}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. PROJECTS PAGE --- */}
      <section id="projects" className="min-h-screen py-24 px-6 bg-[#050a14]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 border-l-4 border-cyan-400 pl-6">Latest Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-[#0f172a] rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-400/50 transition-all group">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-cyan-500/10 group-hover:bg-transparent transition-all z-10" />
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] bg-white/5 px-3 py-1 rounded-full text-slate-300 border border-white/5">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 3. SKILLS PAGE (NOW WITH LOGOS) --- */}
      <section id="skills" className="min-h-screen py-24 px-6 flex items-center bg-[#020617]">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Proficiency</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {skillCategories.map((cat, idx) => (
              <div key={idx} className="bg-[#0f172a]/50 p-8 rounded-2xl border border-white/5 hover:border-cyan-400/30 transition-all">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
                  {cat.icon}
                  <h3 className="text-2xl font-bold text-white">{cat.title}</h3>
                </div>
                <div className="space-y-6">
                  {cat.skills.map((skill) => (
                    <SkillBar 
                        key={`${skill.name}-${skillsRefreshKey}`} 
                        name={skill.name} 
                        level={skill.level} 
                        logo={skill.logo} 
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. CONTACT PAGE --- */}
      <section id="contact" className="min-h-screen py-24 px-6 flex items-center justify-center bg-[#050a14]">
        <div className="max-w-4xl w-full bg-[#0f172a] p-10 md:p-16 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
            <p className="text-slate-400 text-lg">Feel free to reach out for collaborations or just a friendly hello!</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">Email</h3>
                  <a href="mailto:iansanchez.dev@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors">iansanchez.dev@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                  <Phone className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">Phone</h3>
                  <a href="tel:09050914548" className="text-slate-400 hover:text-cyan-400 transition-colors">09050914548</a>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-6">
              <h3 className="text-white font-bold text-lg mb-2">Connect with me</h3>
              <div className="flex flex-wrap gap-4">
                <a href="https://www.facebook.com/ian.labadanll" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 bg-[#020617] border border-white/10 rounded-xl hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all group">
                  <Facebook className="w-6 h-6 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                  <span className="text-slate-400 group-hover:text-white font-medium">Facebook</span>
                </a>
                <a href="https://www.instagram.com/itsme_iansk?igsh=MXBvNnRpamRmdTV4Yw==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 bg-[#020617] border border-white/10 rounded-xl hover:border-pink-500 hover:shadow-[0_0_15px_rgba(236,72,153,0.2)] transition-all group">
                  <Instagram className="w-6 h-6 text-slate-400 group-hover:text-pink-500 transition-colors" />
                  <span className="text-slate-400 group-hover:text-white font-medium">Instagram</span>
                </a>
                <a href="https://www.linkedin.com/in/ian-labadan-9803013a9?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 px-6 py-4 bg-[#020617] border border-white/10 rounded-xl hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all group">
                  <Linkedin className="w-6 h-6 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  <span className="text-slate-400 group-hover:text-white font-medium">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. MY WEBSITE --- */}
      <section id="my-website" className="min-h-screen py-24 px-6 flex flex-col items-center justify-center bg-[#020617]">
        <div className="max-w-6xl w-full">
           <div className="text-center mb-16">
              <span className="text-cyan-400 font-mono tracking-widest uppercase mb-2 block">Featured Work</span>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">IL Developer Studio</h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">My personal development studio portfolio showcasing high-end web solutions, database management, and API integrations.</p>
           </div>
           <div className="relative group w-full aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#0f172a]">
              <img src="/il-studio.png" alt="IL Developer Studio Preview" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center backdrop-blur-sm gap-6">
                 <Globe className="w-16 h-16 text-cyan-400 animate-bounce" />
                 <a href="https://unspinning-georgiann-flimsily.ngrok-free.dev/IL_Studio/index.php/home" target="_blank" rel="noopener noreferrer" className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-10 py-4 rounded-full text-lg transition-all transform hover:scale-105 flex items-center gap-3 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                   Visit Live Site <ExternalLink size={20} />
                 </a>
              </div>
           </div>
        </div>
      </section>

      {/* --- 6. RESUME PAGE --- */}
      <section id="resume" className="min-h-screen py-24 px-6 flex flex-col items-center bg-[#050a14]">
        <h2 className="text-4xl font-bold mb-8">My Resume</h2>
        <div className="w-full max-w-[210mm] aspect-[210/297] bg-white text-black p-8 shadow-2xl rounded-sm overflow-hidden relative group">
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
             <div className="text-center">
               <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
               <p className="text-slate-400 font-bold">Resume Image Preview</p>
               <p className="text-slate-300 text-sm">Upload your A4 image to public folder</p>
             </div>
          </div>
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
            <a href="#" className="bg-cyan-500 text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2">
              <Download size={20} /> Download PDF
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/5 bg-[#020617]">
        <p>© 2026 Ian Sanchez • Built with React & Tailwind</p>
      </footer>
    </div>
  );
}