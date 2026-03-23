import { motion } from "framer-motion";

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
    title: "Deployment & DevOps",
    gradient: "from-accent to-secondary",
    skills: ["Docker", "FastAPI", "Flask", "Git", "CI/CD", "Linux", "AWS"],
  },
  {
    title: "Analytics & BI",
    gradient: "from-secondary to-accent",
    skills: ["Power BI", "Plotly", "Pandas", "Metabase", "Streamlit", "NumPy"],
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 relative scroll-mt-24">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/4 blur-[140px] rounded-full" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-heading">Tech Arsenal</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Tools I <span className="text-gradient">Use Daily</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mt-3 text-sm">
            Battle-tested technologies for building intelligent, scalable systems.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto"
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={staggerItem}
              className="group p-6 rounded-2xl glass hover:glow-primary transition-all duration-500 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${cat.gradient}`} />
                <h3 className="font-display text-base font-semibold">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-muted/50 text-muted-foreground border border-border/30 hover:border-primary/30 hover:text-primary hover:bg-primary/5 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
