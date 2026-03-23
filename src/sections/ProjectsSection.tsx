import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import trafficImg from "@/assets/projects/traffic-violation.png";
import retailImg from "@/assets/projects/retail-analytics.png";
import focusImg from "@/assets/projects/focuslens.png";
import articleImg from "@/assets/projects/articlelens.png";
import auraImg from "@/assets/projects/aurastyle.png";

const featured = [
  {
    title: "Real-Time Traffic Violation Detection",
    description: "AI-powered CCTV analytics — detects vehicles, reads license plates (ALPR), tracks movement, and flags violations like red-light crossing with a live dashboard.",
    image: trafficImg,
    tags: ["YOLO", "Object Tracking", "Computer Vision", "Analytics"],
    link: "https://www.upwork.com/freelancers/~01e5214c6acb903717",
    impact: "Deployed for live traffic monitoring",
  },
  {
    title: "Smart Retail Analytics Platform",
    description: "Real-time people analytics for shopping centers — tracks individuals across zones using ReID, analyzes dwell time, queue density, and generates heatmaps.",
    image: retailImg,
    tags: ["Computer Vision", "YOLO", "Deep Learning", "Real-Time"],
    link: "https://www.upwork.com/freelancers/~01e5214c6acb903717",
    impact: "Processing 50+ CCTV feeds",
  },
  {
    title: "FocusLens — Engagement Tracker",
    description: "Privacy-focused engagement tracker for remote professionals. Monitors gaze direction, speech activity, and screen distance — no recording, no sensitive data.",
    image: focusImg,
    tags: ["Computer Vision", "ML", "Privacy-First", "Streamlit"],
    github: "https://github.com/AliNaveed01/FocusLens",
    impact: "Open-source tool",
  },
  {
    title: "ArticleLens AI",
    description: "AI-powered article intelligence — search or upload news articles for AI summaries, keyword extraction, sentiment analysis, and emotion breakdowns.",
    image: articleImg,
    tags: ["LLM", "Text Summarization", "Prompt Engineering"],
    link: "https://www.upwork.com/freelancers/~01e5214c6acb903717",
    impact: "Used by content teams",
  },
  {
    title: "AuraStyle — AI Fashion Assistant",
    description: "AI fashion assistant that transforms natural prompts into curated outfit suggestions using LLM intelligence and structured fashion datasets.",
    image: auraImg,
    tags: ["NLP", "Generative AI", "API Integration"],
    github: "https://github.com/AliNaveed01/AuraStyle",
    impact: "AI-driven styling",
  },
];

const otherProjects = [
  { title: "QualiCast", description: "AI visual quality control with real-time classification for manufacturing.", tags: ["PyTorch", "CV"], github: "https://github.com/AliNaveed01/QualiCast" },
  { title: "ScrapeNExplain", description: "LLM-based web scraping and automatic article summarization.", tags: ["LangChain", "LLMs"], github: "https://github.com/AliNaveed01/ScrapeNExplain" },
  { title: "SwingRadar", description: "Vision-based motion tracking and analytics for sports swing analysis.", tags: ["OpenCV", "Pose"], github: "https://github.com/AliNaveed01/SwingRadar" },
  { title: "SunSurplus-AI", description: "Solar energy surplus detection using computer vision and ML.", tags: ["ML", "CV"], github: "https://github.com/AliNaveed01/SunSurplus-AI" },
  { title: "Image Captioning", description: "BLIP + LSTM multi-lingual image captioning (Urdu/English).", tags: ["BLIP", "NLP"], github: "https://github.com/AliNaveed01/ImageCaptioning-Urdu" },
  { title: "Personal Assistant Bot", description: "RAG chatbot with Google Calendar and News API integrations.", tags: ["RAG", "LangChain"], github: "https://github.com/AliNaveed01/Personal-Assistant-LLM" },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const ProjectsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -el.clientWidth * 0.8 : el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-20 relative scroll-mt-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/10 to-transparent" />
      <div className="relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="section-heading">Portfolio</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Projects That <span className="text-gradient">Prove It</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mt-3 text-sm">
              Real-world AI systems built for clients — not toy projects.
            </p>
          </motion.div>
        </div>

        {/* Carousel */}
        <div className="relative">
          {canScrollLeft && (
            <Button variant="outline" size="icon" onClick={() => scroll("left")}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full glass border-border/40 hover:border-primary/40 hover:text-primary w-10 h-10"
            >
              <ChevronLeft size={20} />
            </Button>
          )}
          {canScrollRight && (
            <Button variant="outline" size="icon" onClick={() => scroll("right")}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full glass border-border/40 hover:border-primary/40 hover:text-primary w-10 h-10"
            >
              <ChevronRight size={20} />
            </Button>
          )}

          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide px-[max(1rem,calc((100vw-72rem)/2+1rem))] pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {featured.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group flex-shrink-0 w-[85vw] md:w-[560px] lg:w-[640px] rounded-2xl glass overflow-hidden hover:glow-primary transition-all duration-500 snap-start"
              >
                <div className="relative overflow-hidden h-52 md:h-60">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className="bg-primary/90 text-primary-foreground border-0 text-[10px]">
                      <Star size={10} className="mr-1" /> Featured
                    </Badge>
                  </div>
                  {project.impact && (
                    <div className="absolute bottom-3 right-3">
                      <Badge className="bg-card/80 backdrop-blur-sm text-foreground border-border/30 text-[10px]">{project.impact}</Badge>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-semibold mb-2 line-clamp-1">{project.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3 leading-relaxed line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-[10px] bg-muted/60 border-0">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass hover:text-primary hover:border-primary/30 transition-all">
                        <Github size={14} /> Code
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass hover:text-primary hover:border-primary/30 transition-all">
                        <ExternalLink size={14} /> Upwork
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div className="container mx-auto px-4 md:px-6 mt-14">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h3 className="font-display text-lg font-semibold text-center mb-6">
              More <span className="text-gradient-accent">Open Source</span>
            </h3>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto"
            >
              {otherProjects.map((project) => (
                <motion.div key={project.title} variants={staggerItem}
                  className="group p-4 rounded-xl glass hover:glow-primary transition-all duration-500 hover:-translate-y-0.5"
                >
                  <h4 className="font-display text-sm font-semibold mb-1">{project.title}</h4>
                  <p className="text-[11px] text-muted-foreground mb-2.5 leading-relaxed">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[9px] bg-muted/50 border-0">{tag}</Badge>
                      ))}
                    </div>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <Github size={14} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
