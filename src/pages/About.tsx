import { motion } from "framer-motion";
import { GraduationCap, Globe, Github, Linkedin, ExternalLink, Zap, MessageSquare, Rocket } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 } as const,
  }),
};

const workSteps = [
  { step: "01", icon: MessageSquare, title: "Understand", desc: "Deep-dive into your problem, data, and business goals.", gradient: "from-primary to-secondary" },
  { step: "02", icon: Zap, title: "Build", desc: "Iterative development with regular demos and feedback loops.", gradient: "from-accent to-primary" },
  { step: "03", icon: Rocket, title: "Deliver", desc: "Production-ready code, documentation, and deployment support.", gradient: "from-secondary to-accent" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20 mesh-bg relative">
        <div className="absolute inset-0 dot-grid opacity-10" />
        <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
          <motion.div initial="hidden" animate="visible">
            <motion.p variants={fadeUp} custom={0} className="section-heading">About Me</motion.p>
            <motion.h1 variants={fadeUp} custom={1} className="page-title">
              Building <span className="text-gradient">Intelligent Systems</span> That Matter
            </motion.h1>

            {/* Bio with side accent */}
            <motion.div variants={fadeUp} custom={2} className="relative pl-6 border-l-2 border-primary/30 space-y-4 text-muted-foreground leading-relaxed mb-16">
              <p>
                I'm Naveed Ali, an AI/ML Engineer with over 3 years of hands-on experience building production-grade intelligent systems. My work spans Computer Vision, Natural Language Processing, Large Language Models, and end-to-end AI pipelines for enterprise clients.
              </p>
              <p>
                I specialize in turning cutting-edge research into deployable solutions — whether it's real-time object detection systems using YOLO and Detectron2, RAG-powered knowledge assistants with LangChain, or multi-agent AI workflows using CrewAI and LangGraph.
              </p>
              <p>
                On Upwork, I maintain a <span className="text-primary font-medium">5.0★ rating</span> with <span className="text-primary font-medium">100% Job Success Score</span>, having delivered 12+ projects ranging from AI-powered CCTV analytics to intelligent document processing systems.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div variants={fadeUp} custom={3} className="p-6 rounded-2xl glass glow-primary mb-16">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center">
                  <GraduationCap className="text-primary-foreground" size={22} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">BS Data Science</h3>
                  <p className="text-sm text-muted-foreground">FAST NUCES — National University of Computer and Emerging Sciences</p>
                </div>
              </div>
            </motion.div>

            {/* How I Work */}
            <motion.div variants={fadeUp} custom={4} className="mb-16">
              <h2 className="font-display text-2xl font-bold mb-8 text-center">
                How I <span className="text-gradient-accent">Work</span> With Clients
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {workSteps.map((item) => (
                  <div key={item.step} className="relative p-8 rounded-2xl glass group hover:glow-primary transition-all duration-500">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <item.icon className="text-primary-foreground" size={18} />
                    </div>
                    <span className="font-display text-4xl font-bold text-muted/50 absolute top-4 right-6">{item.step}</span>
                    <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages & Links */}
            <motion.div variants={fadeUp} custom={5} className="flex flex-col md:flex-row gap-10 p-8 rounded-2xl glass">
              <div>
                <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                  <Globe size={18} className="text-primary" /> Languages
                </h3>
                <div className="flex gap-2">
                  {["English", "Urdu", "Hindi"].map((lang) => (
                    <span key={lang} className="px-3 py-1.5 rounded-lg bg-muted text-xs font-medium text-muted-foreground">{lang}</span>
                  ))}
                </div>
              </div>
              <div className="md:ml-auto">
                <h3 className="font-display font-semibold mb-3">Connect</h3>
                <div className="flex gap-2">
                  {[
                    { icon: Github, href: "https://github.com/AliNaveed01" },
                    { icon: Linkedin, href: "https://www.linkedin.com/in/naveed-ali-l201244/" },
                    { icon: ExternalLink, href: "https://www.upwork.com/freelancers/~01e5214c6acb903717" },
                  ].map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="p-2.5 rounded-xl glass hover:glow-primary hover:text-primary transition-all duration-300">
                      <s.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
