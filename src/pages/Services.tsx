import { motion } from "framer-motion";
import { Eye, Brain, Bot, BarChart3, Cog, Video, ArrowUpRight } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Real-time object detection, image segmentation, tracking, and visual analytics systems for surveillance, manufacturing, and autonomous applications.",
    technologies: ["YOLO", "Detectron2", "OpenCV", "ONNX", "SAM", "DeepSORT"],
    gradient: "from-primary to-secondary",
    glow: "glow-primary",
  },
  {
    icon: Brain,
    title: "NLP & LLMs",
    description: "Retrieval-augmented generation (RAG), intelligent chatbots, text classification, semantic search, and embeddings-powered knowledge systems.",
    technologies: ["LangChain", "LangGraph", "OpenAI", "Ollama", "HuggingFace", "ChromaDB"],
    gradient: "from-accent to-primary",
    glow: "glow-accent",
  },
  {
    icon: Bot,
    title: "AI Systems & Automation",
    description: "Multi-agent orchestration, decision pipelines, intelligent workflows, and enterprise AI integration for business process automation.",
    technologies: ["CrewAI", "LangGraph", "AutoGen", "FastAPI", "Celery"],
    gradient: "from-secondary to-primary",
    glow: "glow-secondary",
  },
  {
    icon: BarChart3,
    title: "Data Science & Analytics",
    description: "Predictive modeling, statistical analysis, interactive dashboards, and business intelligence solutions to drive data-informed decisions.",
    technologies: ["Python", "Pandas", "scikit-learn", "Power BI", "Plotly", "Metabase"],
    gradient: "from-primary to-accent",
    glow: "glow-primary",
  },
  {
    icon: Cog,
    title: "ML Engineering",
    description: "End-to-end ML pipelines, model optimization, quantization, deployment, and MLOps for scalable, production-ready machine learning systems.",
    technologies: ["PyTorch", "TensorFlow", "Docker", "ONNX", "TensorRT", "CI/CD"],
    gradient: "from-accent to-secondary",
    glow: "glow-accent",
  },
  {
    icon: Video,
    title: "AI Consultation",
    description: "30-minute Zoom sessions for AI/ML guidance — architecture reviews, project scoping, technology selection, and implementation strategy.",
    technologies: ["Strategy", "Architecture", "Code Review", "Mentoring"],
    gradient: "from-secondary to-accent",
    glow: "glow-secondary",
  },
];

const skillCategories = [
  {
    title: "Languages",
    gradient: "from-primary to-secondary",
    skills: ["Python", "SQL", "JavaScript"],
  },
  {
    title: "ML / Deep Learning",
    gradient: "from-accent to-primary",
    skills: ["PyTorch", "TensorFlow", "scikit-learn", "Keras", "XGBoost"],
  },
  {
    title: "Computer Vision",
    gradient: "from-secondary to-primary",
    skills: ["YOLO", "OpenCV", "Detectron2", "ONNX", "SAM", "DeepSORT", "TensorRT"],
  },
  {
    title: "NLP / LLMs",
    gradient: "from-primary to-accent",
    skills: ["LangChain", "LangGraph", "RAG", "CrewAI", "Ollama", "HuggingFace", "OpenAI"],
  },
  {
    title: "Tools & Deployment",
    gradient: "from-accent to-secondary",
    skills: ["Docker", "FastAPI", "Flask", "Git", "CI/CD", "Linux", "AWS"],
  },
  {
    title: "Analytics & BI",
    gradient: "from-secondary to-accent",
    skills: ["Power BI", "Plotly", "Pandas", "Metabase", "Streamlit", "NumPy"],
  },
];

const Services = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#skills") {
      setTimeout(() => {
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20 relative">
        {/* Background effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 blur-[150px] rounded-full" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Services Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <p className="section-heading">What I Offer</p>
            <h1 className="page-title">
              My <span className="text-gradient">Services</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              End-to-end AI/ML solutions from prototype to production, tailored to your business needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`group relative p-8 rounded-2xl glass hover:${service.glow} transition-all duration-500`}
              >
                <div className={`absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full`} />
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="text-primary-foreground" size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 flex items-center gap-2">
                  {service.title}
                  <ArrowUpRight size={16} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs bg-muted/80 hover:bg-primary/10 hover:text-primary transition-colors">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skills Section */}
          <div id="skills" className="pt-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="section-heading">Tech Arsenal</p>
              <h2 className="page-title">
                Skills & <span className="text-gradient">Tech Stack</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Technologies I use daily to build intelligent, scalable AI systems.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {skillCategories.map((cat, i) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group p-8 rounded-2xl glass hover:glow-primary transition-all duration-500"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-1.5 h-10 rounded-full bg-gradient-to-b ${cat.gradient}`} />
                    <h3 className="font-display text-lg font-semibold">{cat.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.05 }}
                        className="px-4 py-2 rounded-xl text-sm font-medium bg-muted/60 text-muted-foreground border border-border/50 hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
