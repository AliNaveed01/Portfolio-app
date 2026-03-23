import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";

import trafficImg from "@/assets/projects/traffic-violation.png";
import retailImg from "@/assets/projects/retail-analytics.png";
import focusImg from "@/assets/projects/focuslens.png";
import articleImg from "@/assets/projects/articlelens.png";
import auraImg from "@/assets/projects/aurastyle.png";

const featured = [
  {
    title: "Real-Time Traffic Violation Detection (ALPR + CV Analytics)",
    description: "AI-powered traffic violation detection using CCTV feeds — detects vehicles, reads license plates (ALPR), tracks movement, and identifies violations like red-light crossing. Includes a live dashboard with analytics.",
    image: trafficImg,
    tags: ["YOLO", "Object Detection & Tracking", "Computer Vision", "Analytics", "Dashboard"],
    link: "https://www.upwork.com/freelancers/~01e5214c6acb903717",
  },
  {
    title: "Smart Retail Analytics: Footfall, Heatmaps & Tracking",
    description: "Real-time people analytics for shopping centers using CCTV and computer vision. Tracks individuals across zones using ReID, analyzes dwell time, queue density, and generates heatmaps for operational intelligence.",
    image: retailImg,
    tags: ["Computer Vision", "YOLO", "Deep Learning", "Object Detection & Tracking", "Real Time Stream Processing"],
    link: "https://www.upwork.com/freelancers/~01e5214c6acb903717",
  },
  {
    title: "FocusLens — Real-time Focus & Engagement Tracker",
    description: "Privacy-focused engagement tracker for remote professionals. Monitors gaze direction, speech activity, and screen distance locally — no recording, no sensitive data. Built with OpenCV, MediaPipe & Streamlit.",
    image: focusImg,
    tags: ["Computer Vision", "Object Tracking", "Machine Learning", "Streamlit"],
    github: "https://github.com/AliNaveed01/FocusLens",
  },
];

const otherProjects = [
  {
    title: "ArticleLens AI",
    description: "AI-powered article intelligence platform — search or upload news articles for AI summaries, keyword extraction, sentiment analysis, and emotion breakdowns.",
    image: articleImg,
    tags: ["Prompt Engineering", "Text Summarization", "Large Language Model"],
    link: "https://www.upwork.com/freelancers/~01e5214c6acb903717",
  },
  {
    title: "AuraStyle",
    description: "AI fashion assistant that transforms natural prompts into curated outfit suggestions using LLM intelligence and a massive structured dataset from Farfetch.",
    image: auraImg,
    tags: ["Python", "NLP", "Generative AI", "API Integration"],
    github: "https://github.com/AliNaveed01/AuraStyle",
  },
  {
    title: "QualiCast",
    description: "AI-powered visual quality control tool with real-time classification for manufacturing inspection.",
    tags: ["PyTorch", "Computer Vision", "Classification"],
    github: "https://github.com/AliNaveed01/QualiCast",
  },
  {
    title: "ScrapeNExplain",
    description: "LLM-based tool for web scraping and automatic article summarization, simplifying content consumption.",
    tags: ["LangChain", "Python", "LLMs", "Web Scraping"],
    github: "https://github.com/AliNaveed01/ScrapeNExplain",
  },
  {
    title: "SwingRadar",
    description: "Motion tracking and analytics via vision-based systems for sports swing analysis.",
    tags: ["OpenCV", "Pose Estimation", "Python"],
    github: "https://github.com/AliNaveed01/SwingRadar",
  },
  {
    title: "SunSurplus-AI",
    description: "Solar energy surplus detection system using computer vision and machine learning models.",
    tags: ["ML", "Computer Vision", "Energy"],
    github: "https://github.com/AliNaveed01/SunSurplus-AI",
  },
  {
    title: "Image Captioning (Urdu/English)",
    description: "BLIP + LSTM powered multi-lingual image captioning system supporting both Urdu and English outputs.",
    tags: ["BLIP", "LSTM", "NLP", "Computer Vision"],
    github: "https://github.com/AliNaveed01/ImageCaptioning-Urdu",
  },
  {
    title: "Personal Assistant Bot",
    description: "RAG-enabled chatbot integrating Google Calendar and News APIs for personal productivity.",
    tags: ["RAG", "LangChain", "API Integration"],
    github: "https://github.com/AliNaveed01/Personal-Assistant-LLM",
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 blur-[150px] rounded-full" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <p className="section-heading">Portfolio</p>
            <h1 className="page-title">
              Featured <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Real-world AI systems I've built for clients and open-source — from computer vision pipelines to LLM-powered platforms.
            </p>
          </motion.div>

          {/* Featured Projects */}
          <div className="space-y-8 max-w-5xl mx-auto mb-24">
            {featured.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl glass overflow-hidden hover:glow-primary transition-all duration-500"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative overflow-hidden h-64 lg:h-auto">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent lg:bg-gradient-to-r" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary/90 text-primary-foreground border-0">
                        <Star size={12} className="mr-1" /> Featured
                      </Badge>
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-8 flex flex-col justify-center">
                    <h3 className="font-display text-xl font-semibold mb-3">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs bg-muted/80">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium glass hover:text-primary hover:border-primary/40 transition-all">
                          <Github size={16} /> GitHub
                        </a>
                      )}
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium glass hover:text-primary hover:border-primary/40 transition-all">
                          <ExternalLink size={16} /> View on Upwork
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Other Projects */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="text-center mb-10">
              <p className="section-heading">More Work</p>
              <h2 className="font-display text-3xl font-bold">
                Other <span className="text-gradient-accent">Projects</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {otherProjects.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group p-6 rounded-2xl glass hover:glow-primary transition-all duration-500 flex flex-col"
                >
                  {project.image && (
                    <div className="relative overflow-hidden rounded-xl mb-4 h-40">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
                    </div>
                  )}
                  <h3 className="font-display text-lg font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-muted/80">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Github size={14} /> Code
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <ExternalLink size={14} /> View
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Projects;
