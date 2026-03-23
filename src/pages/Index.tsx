import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Eye,
  Bot,
  Briefcase,
  Clock,
  CheckCircle2,
  TrendingUp,
  Shield,
  Zap,
  Sparkles,
  Calendar,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutSection from "@/sections/AboutSection";
import ServicesSection from "@/sections/ServicesSection";
import SkillsSection from "@/sections/SkillsSection";
import ProjectsSection from "@/sections/ProjectsSection";
import ExperienceSection from "@/sections/ExperienceSection";
import ContactSection from "@/sections/ContactSection";
import { useRef } from "react";

const stats = [
  { icon: Clock, value: "3+", label: "Years in Production AI", suffix: "" },
  { icon: Briefcase, value: "12+", label: "Systems Shipped", suffix: "" },
  { icon: CheckCircle2, value: "100%", label: "Client Satisfaction", suffix: "" },
];

const highlights = [
  {
    icon: Eye,
    title: "Computer Vision",
    desc: "Real-time detection, segmentation & tracking — deployed and serving live traffic.",
    tools: "YOLO · Detectron2 · OpenCV",
    gradient: "from-primary to-secondary",
  },
  {
    icon: Brain,
    title: "LLM & RAG Systems",
    desc: "Enterprise knowledge bases, intelligent search, and document processing pipelines.",
    tools: "LangChain · OpenAI · ChromaDB",
    gradient: "from-secondary to-primary",
  },
  {
    icon: Bot,
    title: "AI Agents & Automation",
    desc: "Multi-agent orchestration that replaces manual workflows with reliable AI systems.",
    tools: "CrewAI · LangGraph · FastAPI",
    gradient: "from-primary to-accent",
  },
];

const whyHireMe = [
  {
    icon: TrendingUp,
    title: "Track Record",
    desc: "12+ engagements delivered with 100% client satisfaction. Teams re-engage because I ship outcomes — not just code.",
  },
  {
    icon: Shield,
    title: "Production-Ready",
    desc: "Every system is containerized, tested, and deployed with monitoring. No notebook prototypes — only production artifacts.",
  },
  {
    icon: Zap,
    title: "Clear Communication",
    desc: "Regular demos, async updates, and on-time delivery. You'll always know exactly where things stand.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const Index = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.97]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <motion.section
        ref={heroRef}
        id="home"
        className="relative pt-28 pb-16 md:pt-40 md:pb-28 overflow-hidden mesh-bg scroll-mt-24"
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        <div className="absolute top-20 -left-40 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute bottom-10 -right-40 w-[500px] h-[500px] rounded-full bg-secondary/4 blur-[140px]" />
        <div className="absolute inset-0 dot-grid opacity-[0.08]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" className="max-w-3xl mx-auto text-center">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium tracking-wider uppercase text-primary mb-8">
              <Sparkles size={14} className="animate-pulse" />
              Available for Hire — AI/ML Engineer
            </motion.div>

            <motion.h1 variants={fadeUp} custom={1} className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-bold mb-6 leading-[1.05] tracking-tight">
              I Build AI That{" "}
              <span className="text-gradient">Ships.</span>
            </motion.h1>

            <motion.p variants={fadeUp} custom={2} className="text-lg md:text-xl text-muted-foreground mb-3 max-w-2xl mx-auto leading-relaxed">
              Production-grade <span className="text-foreground font-medium">computer vision</span>, <span className="text-foreground font-medium">LLM pipelines</span>, and <span className="text-foreground font-medium">AI automation</span> — engineered to deliver measurable business impact.
            </motion.p>

            <motion.p variants={fadeUp} custom={3} className="text-sm text-muted-foreground/60 mb-10 max-w-lg mx-auto tracking-wide">
              3+ years · 12+ systems shipped · 100% client satisfaction
            </motion.p>

            <motion.div variants={fadeUp} custom={4} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                size="lg"
                className="bg-gradient-primary text-primary-foreground hover:opacity-90 text-base px-8 glow-primary font-semibold h-12 rounded-xl"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Mail className="mr-2" size={16} /> Let's Talk
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base px-6 glass border-border/40 hover:border-primary/40 hover:text-primary h-12 rounded-xl">
                <a href="https://www.upwork.com/services/consultation/development-it-naveed-2014188152005455318" target="_blank" rel="noopener noreferrer">
                  <Calendar className="mr-2" size={16} /> Book Consultation
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base px-6 glass border-secondary/40 hover:border-secondary/60 hover:text-secondary h-12 rounded-xl">
                <a href="https://www.upwork.com/freelancers/~01e5214c6acb903717" target="_blank" rel="noopener noreferrer">
                  Engage Me <ArrowRight className="ml-2" size={16} />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                className="flex flex-col items-center p-5 rounded-2xl glass hover:glow-primary transition-all duration-500 group cursor-default"
              >
                <stat.icon className="text-primary/50 group-hover:text-primary mb-2 transition-colors duration-300" size={20} />
                <span className="font-display text-2xl font-bold text-gradient">{stat.value}</span>
                <span className="text-[11px] text-muted-foreground mt-1 tracking-wide uppercase">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* About */}
      <AboutSection />

      {/* Why Hire Me */}
      <section id="why-me" className="py-20 relative scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/15 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <p className="section-heading">Why Work With Me</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Built for <span className="text-gradient">Delivery</span>
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto"
          >
            {whyHireMe.map((item) => (
              <motion.div key={item.title} variants={staggerItem}
                className="group p-7 rounded-2xl glass hover:glow-primary transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/15 group-hover:border-primary/30 transition-all duration-300">
                  <item.icon className="text-primary" size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Core Expertise */}
      <section id="expertise" className="py-20 relative scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <p className="section-heading">Specializations</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              What I <span className="text-gradient">Deliver</span>
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto"
          >
            {highlights.map((item) => (
              <motion.div key={item.title} variants={staggerItem}
                className="group p-7 rounded-2xl glass hover:glow-primary transition-all duration-500 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="text-primary-foreground" size={24} />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{item.desc}</p>
                <p className="text-xs text-primary/70 font-medium tracking-wide">{item.tools}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Services */}
      <ServicesSection />

      <div className="section-divider" />

      {/* Skills */}
      <SkillsSection />

      <div className="section-divider" />

      {/* Projects */}
      <ProjectsSection />

      <div className="section-divider" />

      {/* Experience */}
      <ExperienceSection />

      <div className="section-divider" />

      {/* Contact */}
      <ContactSection />

      <Footer />
    </div>
  );
};

export default Index;