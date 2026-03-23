import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = [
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

const Skills = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20 relative mesh-bg">
        <div className="absolute inset-0 dot-grid opacity-10" />

        <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <p className="section-heading">Tech Arsenal</p>
            <h1 className="page-title">
              Skills & <span className="text-gradient">Tech Stack</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Technologies I use daily to build intelligent, scalable AI systems.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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
      </main>
      <Footer />
    </div>
  );
};

export default Skills;
