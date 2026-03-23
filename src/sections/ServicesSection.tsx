import { motion } from "framer-motion";
import { Eye, Brain, Bot, BarChart3, Cog, Video, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Object detection, segmentation, and tracking for surveillance, manufacturing, and autonomous systems.",
    technologies: ["YOLO", "Detectron2", "OpenCV", "ONNX", "SAM"],
    gradient: "from-primary to-secondary",
  },
  {
    icon: Brain,
    title: "NLP & LLM Systems",
    description: "RAG pipelines, intelligent chatbots, semantic search, and document processing at enterprise scale.",
    technologies: ["LangChain", "LangGraph", "OpenAI", "HuggingFace", "ChromaDB"],
    gradient: "from-accent to-primary",
  },
  {
    icon: Bot,
    title: "AI Agents & Automation",
    description: "Multi-agent orchestration and intelligent workflows that automate complex business processes.",
    technologies: ["CrewAI", "LangGraph", "AutoGen", "FastAPI"],
    gradient: "from-secondary to-primary",
  },
  {
    icon: BarChart3,
    title: "Data Science & BI",
    description: "Predictive models, analytics dashboards, and business intelligence to drive data-informed decisions.",
    technologies: ["Python", "Pandas", "Power BI", "Plotly", "Metabase"],
    gradient: "from-primary to-accent",
  },
  {
    icon: Cog,
    title: "ML Engineering",
    description: "End-to-end pipelines, model optimization, and MLOps for scalable production ML systems.",
    technologies: ["PyTorch", "TensorFlow", "Docker", "TensorRT", "CI/CD"],
    gradient: "from-accent to-secondary",
  },
  {
    icon: Video,
    title: "AI Consultation",
    description: "Architecture reviews, project scoping, and implementation strategy for your AI initiatives.",
    technologies: ["Strategy", "Architecture", "Code Review"],
    gradient: "from-secondary to-accent",
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 relative scroll-mt-24">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/4 blur-[140px] rounded-full" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-heading">What I Offer</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Services That <span className="text-gradient">Drive Impact</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mt-3 text-sm">
            End-to-end AI solutions from concept to production, built for your business needs.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={staggerItem}
              className="group relative p-6 rounded-2xl glass hover:glow-primary transition-all duration-500 hover:-translate-y-1"
            >
              <div className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="text-primary-foreground" size={20} />
              </div>
              <h3 className="font-display text-base font-semibold mb-2 flex items-center gap-1.5">
                {service.title}
                <ArrowUpRight size={14} className="text-muted-foreground/0 group-hover:text-primary transition-all duration-300" />
              </h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {service.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-[10px] bg-muted/60 hover:bg-primary/10 hover:text-primary transition-colors border-0">
                    {tech}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
