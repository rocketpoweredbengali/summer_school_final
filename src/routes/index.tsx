import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import FloatingLines from "../components/FloatingLines";
import Shuffle from "../components/Shuffle";


import jisLogo from "../assets/jis-logo.png";
import jisGroup from "../assets/jis-group.png";
import nagalandLogo from "../assets/nagaland-university.png";
import quantumTigerLogo from "../assets/quantum-tiger.jpeg";
import qrCodeImg from "../assets/qr.png";
import imgManasa from "../assets/speakers/manasa-devadas.jpeg";
import imgAsma from "../assets/speakers/asma-sbai.jpeg";
import imgBahalul from "../assets/speakers/akm-bahalul-haque.jpeg";
import imgSuvendu from "../assets/speakers/suvendu-chand.jpeg";
import imgAtul from "../assets/speakers/atul-joshi.jpeg";
import imgIqbal from "../assets/speakers/iqbal-khan.jpeg";
import imgAnu from "../assets/speakers/anu-sayal.jpeg";
import imgShruti from "../assets/speakers/shruti-gulati.jpeg";
import imgRitesh from "../assets/speakers/ritesh-ranjan.jpg";
import imgNeetu from "../assets/speakers/neetu-bali-kamra.jpeg";
import imgDivya from "../assets/speakers/divya-singh.jpeg";
import imgVivek from "../assets/speakers/vivek-pemawat.jpeg";
import imgRana from "../assets/speakers/rana-dutta.png";
import imgOishila from "../assets/speakers/oishila-bandhyopadhyay.jpeg";
import teamPartha from "../assets/team/partha-sarkar.jpg";
import teamSitanath from "../assets/team/sitanath-biswas.jpeg";
import teamManish from "../assets/team/manish-mukul-das.jpeg";
import teamSayan from "../assets/team/sayan-chakraborty.png";
import teamAbhisekRoy from "../assets/team/abhisek-roy.jpeg";
import teamAbhisekHazra from "../assets/team/abhisek-hazra.jpeg";
import teamArnab from "../assets/team/arnab-kumar-das.jpeg";
import {
  Sparkles, Calendar, Wifi, Users, Cpu, Rocket, GraduationCap,
  Network, Award, Lightbulb, ArrowRight, Phone, Globe,
  Facebook, Instagram, Linkedin, QrCode, ChevronRight, Menu, X,
  MessageSquare, Terminal, Bot, Briefcase, BookOpen, Building
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "International Summer School 2026 on Generative AI | JIS College of Engineering" },
      { name: "description", content: "15-day online Generative AI Summer School. 29 June – 10 July 2026. Organized by Dept. of CST & CSE(AIML), JIS College of Engineering." },
    ],
  }),
});

const speakers = [
  { name: "Manasa Devadas", org: "Microsoft", country: "India", img: imgManasa },
  { name: "Banashri Gogoi", org: "Conduent", country: "India" },
  { name: "Asma Sbai", org: "Cadi Ayyad University", country: "Morocco", img: imgAsma },
  { name: "Dr. AKM Bahalul Haque", org: "Åbo Akademi University", country: "Finland", img: imgBahalul },
  { name: "Suvendu Chand", org: "Action for Policy & Economic Growth", country: "India", img: imgSuvendu },
  { name: "Atul Joshi", org: "Nokia", country: "India", img: imgAtul },
  { name: "Iqbal Khan", org: "Robert Bosch", country: "India", img: imgIqbal },
  { name: "Dr. Anu Sayal", org: "Taylor's University", country: "Malaysia", img: imgAnu },
  { name: "Dr. Shruti Gulati", org: "Pure Learning Education & Research Training", country: "India", img: imgShruti },
  { name: "Dr. Ritesh Ranjan", org: "Jagran Lakecity University", country: "India", img: imgRitesh },
  { name: "Dr. Neetu Bali Kamra", org: "IBM / SAP", country: "India", img: imgNeetu },
  { name: "Divya Singh", org: "SAP Lab", country: "India", img: imgDivya },
  { name: "Vivek Pemawat", org: "Acceldata", country: "India", img: imgVivek },
  { name: "Rana Dutta", org: "Quantum Tiger", country: "India", img: imgRana },
  { name: "Oishila Bandhyopadhyay", org: "IIIT Kalyani", country: "India", img: imgOishila },
];

const highlights = [
  { icon: Cpu, title: "Hands-on Training on Generative AI Tools", desc: "Practical sessions using the latest Generative AI platforms and APIs." },
  { icon: MessageSquare, title: "Introduction to Large Language Models (LLMs)", desc: "Understand the architecture, capabilities, and mechanics behind LLMs." },
  { icon: Terminal, title: "Prompt Engineering Techniques", desc: "Master the art of crafting effective prompts to maximize AI output quality." },
  { icon: Bot, title: "AI Chatbot Development", desc: "Build and deploy intelligent conversational agents from scratch." },
  { icon: Sparkles, title: "Text, Image, and Code Generation", desc: "Generate multi-modal content and functional code using advanced models." },
  { icon: Globe, title: "Real-world Gen AI Applications", desc: "See how Generative AI is transforming various domains and industries." },
  { icon: Briefcase, title: "Mini Projects and Case Studies", desc: "Work on mini-projects and analyze real-world AI implementations." },
  { icon: BookOpen, title: "Research and Publication Guidance", desc: "Learn how to conduct AI research and publish findings in reputed journals." },
  { icon: Building, title: "Exposure to Industry Use Cases", desc: "Gain insights into how top tech companies integrate AI into workflows." },
  { icon: Award, title: "E-Certificate upon Successful Completion", desc: "Receive an official certificate of completion at the end of the program." },
];

const syllabusModules = [
  {
    title: "Module 1: Introduction to Artificial Intelligence and Gen AI",
    topics: ["Evolution of Artificial Intelligence", "Introduction to Generative AI", "Traditional AI vs Generative AI", "Applications of Gen AI", "Future Scope and Industry Trends"]
  },
  {
    title: "Module 2: Fundamentals of Machine Learning and Deep Learning",
    topics: ["Basics of Machine Learning", "Neural Networks and Deep Learning", "NLP Fundamentals", "Transformers and Attention Mechanism", "Introduction to Foundation Models"]
  },
  {
    title: "Module 3: Large Language Models (LLMs)",
    topics: ["Understanding LLM Architecture", "GPT, Gemini, Claude, LLaMA, and Open-source Models", "Tokenization and Embeddings", "Fine-tuning Concepts", "Limitations and Challenges of LLMs"]
  },
  {
    title: "Module 4: Prompt Engineering",
    topics: ["Basics of Prompt Engineering", "Zero-shot and Few-shot Prompting", "Chain-of-Thought Prompting", "Role-based Prompting", "Prompt Optimization Techniques", "Hands-on Prompt Design"]
  },
  {
    title: "Module 5: AI Chatbots and Conversational AI",
    topics: ["Introduction to AI Chatbots", "Building Conversational Systems", "Context Handling in Chatbots", "Integration with APIs", "Chatbot Deployment Basics"]
  },
  {
    title: "Module 6: Retrieval-Augmented Generation (RAG)",
    topics: ["Introduction to RAG Architecture", "Knowledge Retrieval Systems", "Vector Databases", "Embeddings and Semantic Search", "Building Basic RAG Applications"]
  },
  {
    title: "Module 7: AI Agents and Autonomous Systems",
    topics: ["Introduction to AI Agents", "Multi-Agent Systems", "Workflow Automation", "Tool Calling and Agent Frameworks", "Real-world AI Agent Applications"]
  },
  {
    title: "Module 8: AI Image and Multimedia Generation",
    topics: ["Text-to-Image Generation", "Diffusion Models", "AI Video and Audio Generation", "Multimodal AI Systems", "Creative AI Applications"]
  },
  {
    title: "Module 9: Gen AI for Research and Education",
    topics: ["AI-assisted Research", "Literature Review using AI", "AI for Academic Writing", "Research Paper Drafting", "Ethical Usage in Education"]
  },
  {
    title: "Module 10: Ethics, Security, and Responsible AI",
    topics: ["AI Ethics and Bias", "Data Privacy and Security", "Responsible AI Practices", "Risks and Challenges in Gen AI", "Regulatory and Legal Considerations"]
  },
  {
    title: "Module 11: Gen AI Application Development",
    topics: ["Introduction to AI APIs", "Python for Gen AI", "Streamlit/Gradio Interface Development", "AI Model Integration", "Cloud-based Deployment Basics"]
  },
  {
    title: "Module 12: Industry Applications of Gen AI",
    topics: ["Healthcare Applications", "Smart Education Systems", "AI in Cybersecurity", "AI in Agriculture and Finance", "Enterprise AI Solutions"]
  }
];

function Landing() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Fixed full-page animated background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <FloatingLines
          enabledWaves={['top', 'middle', 'bottom']}
          lineCount={[4, 6, 8]}
          lineDistance={[7, 5, 3]}
          bendRadius={5.0}
          bendStrength={-0.5}
          interactive={false}
          parallax={false}
          animationSpeed={0.6}
          linesGradient={['#4549f5', '#7c3aed', '#06b6d4', '#22d3ee']}
          mixBlendMode="screen"
        />
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Nav />
        <Hero />
       
        <About />
        
        <Details />
        
        <Highlights />
        <Syllabus />
        <Speakers />
        <Pricing />
        <Register />
        <OrganizingTeam />
        <Footer />
      </div>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3 sm:py-4">
      <div className="mx-auto max-w-7xl glass rounded-full px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">International Summer School on Generative AI 2026</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#about" className="hover:text-neon transition">About</a>
          <a href="#program" className="hover:text-neon transition">Program</a>
          <a href="#syllabus" className="hover:text-neon transition">Syllabus</a>
          <a href="#speakers" className="hover:text-neon transition">Speakers</a>
          <a href="#register" className="hover:text-neon transition">Register</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSdAfumRWp9TDO6VQa4MO4_gLYOPada4VhFWIc2nPw7uzRgNpQ/viewform?usp=sharing&ouid=116997449402096072585" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full bg-primary text-primary-foreground hover:glow-border transition">
            Register →
          </a>
          <button onClick={() => setOpen(!open)} className="md:hidden size-9 flex items-center justify-center rounded-full hover:bg-white/10 transition" aria-label="Menu">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 mx-auto max-w-7xl glass rounded-2xl p-4 flex flex-col gap-3 text-sm"
          >
            {["about", "program", "syllabus", "speakers", "register"].map((s) => (
              <a key={s} href={`#${s}`} onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg hover:bg-white/10 transition capitalize">{s}</a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative pt-24 pb-6 sm:pb-10 px-4 sm:px-6 overflow-hidden">

      <div className="relative mx-auto max-w-7xl text-backdrop">
        {/* Organizer logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-10 flex flex-wrap items-center gap-4 sm:gap-6 md:gap-10"
        >
          {/* Main Organizers */}
          <div className="flex items-center gap-4">
            <img src={jisGroup} alt="JIS Group Educational Initiatives" className="h-10 sm:h-14 md:h-16 w-auto bg-white/90 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2" width={160} height={64} />
            <img src={jisLogo} alt="JIS College of Engineering" className="h-10 sm:h-14 md:h-16 w-auto bg-white/90 rounded-lg p-1.5 sm:p-2" width={64} height={64} />
          </div>

          {/* Separator */}
          <div className="flex flex-col items-center gap-1">
            <div className="h-px w-12 bg-border hidden md:block" />
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">in association with</span>
            <div className="h-px w-12 bg-border hidden md:block" />
          </div>

          {/* Associated Partners */}
          <div className="flex items-center gap-4">
            <img src={nagalandLogo} alt="Nagaland University" className="h-10 sm:h-14 md:h-16 w-auto bg-white/90 rounded-lg p-1 sm:p-1.5" width={64} height={64} />
            <img src={quantumTigerLogo} alt="Quantum Tiger" className="h-10 sm:h-14 md:h-16 w-auto bg-white/90 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2" width={120} height={64} />
          </div>
        </motion.div>

        {/* meta strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-8"
        >
          <span className="size-2 rounded-full bg-neon animate-pulse-glow" />
          <span>Kalyani · West Bengal</span>
          <span className="text-neon">/</span>
          <span>NAAC A · NIRF · IIC · AICTE</span>
          <span className="text-neon">/</span>
          <span>Edition 01 — 2026</span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-12">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display font-bold leading-[0.85] tracking-tighter text-[clamp(2.5rem,10vw,11rem)]"
            >
              <span className="text-gradient">INTERNATIONAL</span><br />
              <span className="text-gradient">SUMMER</span><br />
              <span className="text-gradient">SCHOOL</span>
              <span className="text-neon">_</span>
              <span className="font-mono text-[0.9em] align-top text-muted-foreground">2026</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              A premium learning opportunity for <span className="text-foreground">students, researchers, professionals,</span> and AI enthusiasts to build future-ready skills in <span className="text-neon">Generative AI</span>.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-6 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
            >
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSdAfumRWp9TDO6VQa4MO4_gLYOPada4VhFWIc2nPw7uzRgNpQ/viewform?usp=sharing&ouid=116997449402096072585" target="_blank" rel="noopener noreferrer" className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-electric via-violet-glow to-neon text-white font-medium rounded-sm overflow-hidden glow-neon text-center">
                <span className="relative z-10 flex items-center justify-center gap-2">Register Now <ArrowRight className="size-4 group-hover:translate-x-1 transition" /></span>
              </a>
              <a href="#program" className="px-6 sm:px-8 py-3 sm:py-4 border border-border glass font-medium rounded-sm hover:border-neon transition flex items-center justify-center gap-2">
                Explore Program <ChevronRight className="size-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative py-6 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-12 text-backdrop">
        <div className="lg:col-span-4">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-4">/ 01 · About</div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold leading-none tracking-tighter">
            Engineered for the<br /><span className="text-gradient">next decade.</span>
          </h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            Organized by the <span className="text-foreground font-medium">Department of CST & CSE (AIML)</span> at JIS College of Engineering — an institution accredited by <span className="text-foreground">NAAC A, NIRF, IIC,</span> and <span className="text-foreground">AICTE</span> — Summer School 2026 is a 15-day deep dive into the technologies reshaping our world.
          </p>
          <p>
            Generative AI, Large Language Models, multimodal systems, agent architectures, and applied research — taught by global experts from <span className="text-foreground">Microsoft, IBM, Bosch, Nokia, SAP,</span> and leading universities across four continents.
          </p>
          <div className="pt-6 grid grid-cols-3 gap-2 sm:gap-4">
            {[["15", "Days"], ["13+", "Speakers"], ["100%", "Online"]].map(([n, l]) => (
              <div key={l} className="glass rounded-md p-4">
                <div className="text-xl sm:text-3xl font-bold text-gradient">{n}</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Details() {
  const items = [
    { icon: Calendar, label: "Dates", value: "28 Jun → 12 Jul 2026", note: "Duration: 15 Days" },
    { icon: Wifi, label: "Mode", value: "100% Online", note: "Learn from anywhere" },
    { icon: Users, label: "Who Can Join", value: "Open to all", note: "No prior experience required" },
  ];
  return (
    <section id="program" className="relative py-6 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl text-backdrop">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-4">/ 02 · Program Details</div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter mb-8 sm:mb-16 max-w-3xl">The signal. <span className="text-gradient">The schedule.</span></h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative glass rounded-lg p-8 hover:border-neon transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-neon/20 to-transparent blur-2xl group-hover:from-neon/40 transition" />
              <item.icon className="size-10 text-neon mb-6" />
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{item.label}</div>
              <div className="text-2xl font-bold mt-2">{item.value}</div>
              <div className="text-sm text-muted-foreground mt-3">{item.note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className="relative py-6 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl text-backdrop">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-4">/ 03 · Highlights</div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter">What you'll <span className="text-gradient">unlock.</span></h2>
          </div>
          <Sparkles className="size-12 text-neon animate-pulse-glow" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="group relative bg-background p-6 sm:p-10 hover:bg-card transition-all duration-300"
            >
              <div className="font-mono text-[10px] text-muted-foreground mb-6">0{i + 1}</div>
              <h.icon className="size-8 text-neon mb-6 group-hover:scale-110 transition" />
              <h3 className="text-xl font-semibold mb-3">{h.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{h.desc}</p>
              <ArrowRight className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 size-5 text-neon opacity-0 group-hover:opacity-100 transition" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Syllabus() {
  return (
    <section id="syllabus" className="relative py-6 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl text-backdrop">
        <div className="flex items-end justify-between mb-10 sm:mb-16 flex-wrap gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-4">/ 04 · Syllabus</div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter">Detailed Course <span className="text-gradient">Syllabus.</span></h2>
          </div>
          <BookOpen className="size-12 text-neon animate-pulse-glow" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {syllabusModules.map((mod, i) => {
            const [modNum, ...titleParts] = mod.title.split(': ');
            return (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative glass rounded-lg p-6 sm:p-8 hover:border-neon transition-all duration-300 flex flex-col h-full"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-neon mb-2">{modNum}</div>
                <h3 className="text-xl font-bold mb-6 leading-tight">{titleParts.join(': ')}</h3>
                <ul className="space-y-3 mt-auto">
                  {mod.topics.map((topic, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-neon mt-1 opacity-50 shrink-0 text-[10px]">■</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}

function Speakers() {
  const doubled = [...speakers, ...speakers];
  return (
    <section id="speakers" className="relative py-6 sm:py-10 overflow-hidden">
      <div className="px-4 sm:px-6 mx-auto max-w-7xl mb-10 sm:mb-16 text-backdrop">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-4">/ 05 · Speakers</div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter max-w-3xl">Voices from the <span className="text-gradient">frontier.</span></h2>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex marquee gap-4 sm:gap-6 w-max">
          {doubled.map((s, i) => (
            <div key={i} className="w-64 sm:w-80 shrink-0 glass rounded-lg p-4 sm:p-6 hover:border-neon transition group">
              <div className="flex items-start justify-between mb-6">
                {s.img ? (
                  <img src={s.img} alt={s.name} className="size-20 rounded-full object-cover ring-2 ring-neon/30" width={80} height={80} loading="lazy" />
                ) : (
                  <div className="size-20 rounded-full bg-gradient-to-br from-electric via-violet-glow to-neon flex items-center justify-center font-bold text-2xl">
                    {s.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                  </div>
                )}
                <div className="font-mono text-[10px] text-muted-foreground">SPK_{String(i % speakers.length + 1).padStart(2, "0")}</div>
              </div>
              <h3 className="text-xl font-bold leading-tight">{s.name}</h3>
              <p className="text-base text-muted-foreground mt-2">{s.org}</p>
              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-neon">{s.country}</span>
                <Globe className="size-4 text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="relative py-6 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl text-backdrop">
        <div className="flex flex-col md:flex-row items-end justify-between mb-10 sm:mb-16 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-4">/ 06 · Pricing</div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter">Summer School <span className="text-gradient">Fees.</span></h2>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="group relative glass rounded-lg p-6 hover:border-neon transition-all duration-500 hover:-translate-y-2 flex flex-col"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-neon/20 to-transparent blur-3xl group-hover:from-neon/40 transition" />
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Indian Learner</div>
            <div className="text-4xl lg:text-5xl font-bold tracking-tighter mb-4">₹999</div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-8 flex-grow">Complete access to the 15-day Generative AI program, hands-on labs, and certification.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative glass rounded-lg p-6 hover:border-neon transition-all duration-500 hover:-translate-y-2 flex flex-col"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-electric/20 to-transparent blur-3xl group-hover:from-electric/40 transition" />
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">International Learner</div>
            <div className="text-4xl lg:text-5xl font-bold tracking-tighter mb-4">$25</div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-8 flex-grow">Complete access to the 15-day Generative AI program, hands-on labs, and certification.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative glass rounded-lg p-6 hover:border-neon transition-all duration-500 hover:-translate-y-2 flex flex-col"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-neon/20 to-transparent blur-3xl group-hover:from-neon/40 transition" />
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Industry Personnel (India)</div>
            <div className="text-4xl lg:text-5xl font-bold tracking-tighter mb-4">₹1999</div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-8 flex-grow">Complete access to the 15-day Generative AI program, hands-on labs, and certification.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
            className="group relative glass rounded-lg p-6 hover:border-neon transition-all duration-500 hover:-translate-y-2 flex flex-col border-neon/50"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-electric/20 to-transparent blur-3xl group-hover:from-electric/40 transition" />
            <div className="absolute -top-3 -right-3">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-neon"></span>
              </span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-neon mb-4">Industry Personnel (Foreign)</div>
            <div className="text-4xl lg:text-5xl font-bold tracking-tighter mb-4">$99</div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-8 flex-grow">Complete access to the 15-day Generative AI program, hands-on labs, and certification.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Register() {
  return (
    <section id="register" className="relative py-6 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl glass rounded-2xl p-8 md:p-16 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-neon/30 rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-electric/30 rounded-full blur-[100px]" />

        <div className="relative grid lg:grid-cols-2 gap-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-4">/ 07 · Reserve Seat</div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter mb-6">
              Limited seats.<br /><span className="text-gradient">Per batch.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md">
              Click below to secure your spot for the 2026 cohort.
            </p>

            <div className="pt-4">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSdAfumRWp9TDO6VQa4MO4_gLYOPada4VhFWIc2nPw7uzRgNpQ/viewform?usp=sharing&ouid=116997449402096072585" target="_blank" rel="noopener noreferrer" className="w-full sm:w-max px-8 py-4 bg-gradient-to-r from-electric via-violet-glow to-neon text-white font-semibold rounded-sm glow-neon hover:opacity-90 transition flex items-center justify-center gap-2">
                Reserve Seat <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-lg p-8 text-center">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Scan to Register</div>
              <div className="mx-auto w-48 h-48 bg-white rounded p-3 flex items-center justify-center">
                <img src={qrCodeImg} alt="Registration QR Code" className="size-full object-contain" />
              </div>
              <div className="mt-4 font-mono text-xs text-neon">JIS.SS.2026/QR</div>
            </div>

            <div className="glass rounded-lg p-6 flex items-center gap-4">
              <div className="size-12 rounded-full bg-gradient-to-br from-electric to-neon flex items-center justify-center">
                <Phone className="size-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Call / WhatsApp</div>
                <a href="tel:+919831280954" className="text-2xl font-bold tracking-tight hover:text-neon transition">+91 9831280954</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OrganizingTeam() {
  const getInitials = (name: string) => {
    const cleanName = name.replace(/^(Prof\.\(Dr\.\)|Dr\.|Mr\.|Mrs\.)\s*/i, '');
    return cleanName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  };

  const advisor = { name: "Prof.(Dr.) Partha Sarkar, Principal of JISCE", img: teamPartha };
  const convenor = { name: "Dr. Sitanath Biswas, HOD, Dept. of CST & CSE(AIML), JISCE", img: teamSitanath };
  
  const teamMembers = [
    { name: "Dr. Manish Mukul Das", img: teamManish },
    { name: "Dr. Sayan Chakraborty", img: teamSayan },
    { name: "Dr. Abhisek Roy", img: teamAbhisekRoy },
    { name: "Mr. Abhisek Hazra", img: teamAbhisekHazra },
    { name: "Mrs. Sashwati Rakshit", img: "" },
    { name: "Mr. Arnab Kumar Das", img: teamArnab }
  ];
  
  const renderAvatar = (person: {name: string, img: string}, sizeClass: string) => (
    person.img ? (
      <img src={person.img} alt={person.name} className={`${sizeClass} rounded-full object-cover ring-2 ring-neon/30 shrink-0`} />
    ) : (
      <div className={`${sizeClass} rounded-full bg-gradient-to-br from-electric via-violet-glow to-neon flex items-center justify-center font-bold text-white shrink-0 shadow-lg`}>
        {getInitials(person.name)}
      </div>
    )
  );

  return (
    <section className="relative py-6 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl text-backdrop">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-4">/ 08 · Organizing Team</div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tighter mb-10">Meet the <span className="text-gradient">Team.</span></h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="glass rounded-lg p-6 hover:border-neon transition-all duration-300 flex items-center gap-4">
            {renderAvatar(advisor, "size-14 sm:size-16 text-lg")}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Advisor</div>
              <div className="text-xl font-bold">{advisor.name}</div>
            </div>
          </div>
          <div className="glass rounded-lg p-6 hover:border-neon transition-all duration-300 flex items-center gap-4">
            {renderAvatar(convenor, "size-14 sm:size-16 text-lg")}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Convenor</div>
              <div className="text-xl font-bold">{convenor.name}</div>
            </div>
          </div>
        </div>
        
        <div className="glass rounded-lg p-6 sm:p-8">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-6">Team Members</div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-6">
            {teamMembers.map((member, i) => (
              <div key={i} className="flex items-center gap-3">
                {renderAvatar(member, "size-10 text-xs")}
                <span className="font-medium text-foreground">{member.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative pt-12 sm:pt-20 pb-8 sm:pb-10 px-4 sm:px-6 border-t border-border grid-bg">
      <div className="mx-auto max-w-7xl text-backdrop">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-10 sm:mb-16">
          <div className="md:col-span-2">
            <div className="text-2xl sm:text-3xl font-bold tracking-tighter">JIS College of <span className="text-gradient">Engineering</span></div>
            <p className="text-sm text-muted-foreground mt-3 max-w-sm">Kalyani, West Bengal · Excellence Through Education. NAAC A · NIRF · IIC · AICTE Accredited.</p>
            <div className="flex gap-3 mt-6">
              <a href="https://www.facebook.com/profile.php?id=61567724974144" target="_blank" rel="noopener noreferrer" className="size-10 glass rounded-full flex items-center justify-center hover:border-neon hover:text-neon transition">
                <Facebook className="size-4" />
              </a>
              <a href="https://www.instagram.com/ai_ml_nlp/" target="_blank" rel="noopener noreferrer" className="size-10 glass rounded-full flex items-center justify-center hover:border-neon hover:text-neon transition">
                <Instagram className="size-4" />
              </a>
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-neon mb-4">Navigate</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-foreground">About</a></li>
              <li><a href="#program" className="hover:text-foreground">Program</a></li>
              <li><a href="#speakers" className="hover:text-foreground">Speakers</a></li>
              <li><a href="#register" className="hover:text-foreground">Register</a></li>
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-neon mb-4">Contact</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="https://www.jiscollege.ac.in" className="hover:text-foreground">www.jiscollege.ac.in</a></li>
              <li><a href="tel:+919831280954" className="hover:text-foreground">+91 9831280954</a></li>
              <li><a href="mailto:[EMAIL_ADDRESS]" className="hover:text-foreground">abhisek.hazra@jiscollege.ac.in</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 sm:pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground text-center sm:text-left">
          <span>© 2026 JIS College of Engineering · All Rights Reserved · Developed by Mr. Sourjya Biswas, Dept. of CST & CSE(AIML), JISCE</span>
          <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-neon animate-pulse-glow" /> System Online · Edition 01</span>
        </div>
      </div>
    </footer>
  );
}
