import { motion } from "framer-motion";
import {
  GraduationCap,
  Globe,
  Github,
  Linkedin,
  ExternalLink,
  Target,
  Code2,
  Rocket,
  FileDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] } as const,
  }),
};

const workflow = [
  {
    icon: Target,
    step: "01",
    title: "Scope",
    desc: "Define the problem, success metrics, and delivery milestones upfront — so every hour moves the needle.",
  },
  {
    icon: Code2,
    step: "02",
    title: "Build",
    desc: "Rapid iteration with continuous testing. Production-grade code from day one — no throwaway prototypes.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Deploy",
    desc: "Containerized release with monitoring, documentation, and a clean handoff your team can maintain.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="py-20 mesh-bg relative">
        <div className="absolute inset-0 dot-grid opacity-[0.06]" />
        <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeUp} custom={0} className="section-heading">
              About Me
            </motion.p>

            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl md:text-4xl font-bold mb-8">
              Engineer Who <span className="text-gradient">Ships Production Systems</span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              custom={2}
              className="relative pl-5 border-l-2 border-primary/25 space-y-3 text-muted-foreground leading-relaxed mb-10 text-[15px]"
            >
              <p>
                I'm Naveed Ali — an AI/ML Engineer with <span className="text-foreground font-medium">3+ years</span> building systems that run in production and drive business outcomes. Not demos. Not prototypes. <span className="text-foreground font-medium">Shipped, monitored, and maintained.</span>
              </p>
              <p>
                I specialize in <span className="text-foreground font-medium">Computer Vision</span> (real-time detection & tracking), <span className="text-foreground font-medium">LLM Systems</span> (RAG pipelines, knowledge assistants), and <span className="text-foreground font-medium">AI Automation</span> (multi-agent orchestration) — all delivered as production-ready, containerized systems.
              </p>
              <p>
                Across <span className="text-primary font-medium">12+ engagements</span>, I've maintained a <span className="text-primary font-medium">100% satisfaction rate</span> — because I treat every deliverable like it's going to serve real users on day one.
              </p>
            </motion.div>

            {/* Resume CTA */}
            <motion.div variants={fadeUp} custom={2.5} className="mb-12">
              <Button asChild size="lg" variant="outline" className="glass border-primary/30 hover:border-primary/50 hover:text-primary rounded-xl h-11 px-6">
                <a href="/Naveed_Ali_2026.pdf" target="_blank" rel="noopener noreferrer">
                  <FileDown className="mr-2" size={16} /> Download Resume
                </a>
              </Button>
            </motion.div>

            {/* How I Work */}
            <motion.div variants={fadeUp} custom={3} className="mb-10">
              <h3 className="font-display text-sm font-semibold tracking-[0.15em] uppercase text-muted-foreground mb-5">How I Work</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {workflow.map((step, i) => (
                  <motion.div
                    key={step.title}
                    variants={fadeUp}
                    custom={3 + i}
                    className="group p-5 rounded-xl glass hover:glow-primary transition-all duration-500 hover:-translate-y-0.5 relative"
                  >
                    <span className="absolute top-3 right-3 text-[10px] font-bold tracking-wider text-primary/30 font-display">{step.step}</span>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <step.icon size={16} className="text-primary" />
                      </div>
                      <span className="font-display text-sm font-semibold">{step.title}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education + Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div variants={fadeUp} custom={6} className="p-5 rounded-xl glass">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <GraduationCap className="text-primary-foreground" size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold">BS Data Science</h3>
                    <p className="text-xs text-muted-foreground">FAST NUCES — National University of Computer & Emerging Sciences</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} custom={7} className="p-5 rounded-xl glass">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-base font-semibold flex items-center gap-2 mb-2">
                      <Globe size={16} className="text-primary" /> Languages
                    </h3>
                    <div className="flex gap-1.5">
                      {["English", "Urdu", "Hindi"].map((lang) => (
                        <span key={lang} className="px-2.5 py-1 rounded-lg bg-muted text-[11px] font-medium text-muted-foreground">{lang}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    {[
                      { icon: Github, href: "https://github.com/AliNaveed01" },
                      { icon: Linkedin, href: "https://www.linkedin.com/in/naveed-ali-l201244/" },
                      { icon: ExternalLink, href: "https://www.upwork.com/freelancers/~01e5214c6acb903717" },
                    ].map((s, i) => (
                      <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                        className="p-2 rounded-lg glass hover:glow-primary hover:text-primary transition-all duration-300"
                      >
                        <s.icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
