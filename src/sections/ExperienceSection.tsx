import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experience = [
  {
    role: "Software Engineer (AI)",
    company: "Infotech Pvt. Ltd",
    period: "Oct 2025 – Present",
    description: "Building production AI systems including document intelligence pipelines, and multi-agent automation for enterprise clients.",
    technologies: ["Python", "LangChain", "CrewAI", "FastAPI", "Docker", "SQL", "Oracle"],
    color: "primary",
  },
  {
    role: "ML Engineer",
    company: "Nexpred Solutions",
    period: "May 2024 – Oct 2025",
    description: "Developed computer vision solutions for manufacturing quality control and NLP-powered analytics dashboards for business intelligence.",
    technologies: ["PyTorch", "Detectron2", "Power BI", "Python", "YOLO"],
    color: "secondary",
  },
  {
    role: "Jr. Data Scientist",
    company: "ML1",
    period: "Feb 2023 – May 2024",
    description: "Built predictive models and data pipelines for financial forecasting, customer churn analysis, and automated reporting systems.",
    technologies: ["scikit-learn", "Pandas", "Plotly", "Flask", "PostgreSQL"],
    color: "accent",
  },
  {
    role: "Jr. Data Scientist",
    company: "Tek AI",
    period: "May 2022 - Feb 2023",
    description: "Worked on NLP text classification, sentiment analysis, and contributed to building training data pipelines.",
    technologies: ["Python", "NLTK", "TensorFlow", "Jupyter"],
    color: "primary",
  },
];


// const experience = [
//   {
//     role: "ML Engineer",
//     company: "TekAI",
//     period: "2025 – Present",
//     description: "Building production AI systems — real-time CCTV analytics, document intelligence pipelines, and multi-agent automation for enterprise clients.",
//     technologies: ["YOLO", "LangChain", "CrewAI", "FastAPI", "Docker"],
//     current: true,
//   },
//   {
//     role: "ML Engineer",
//     company: "ML1",
//     period: "2024 – 2025",
//     description: "Delivered computer vision solutions for manufacturing QC and NLP-powered analytics dashboards for business intelligence.",
//     technologies: ["PyTorch", "Detectron2", "Power BI", "Python"],
//     current: false,
//   },
//   {
//     role: "Data Scientist",
//     company: "Nexpred Solutions",
//     period: "2023 – 2024",
//     description: "Built predictive models and data pipelines for financial forecasting, churn analysis, and automated reporting systems.",
//     technologies: ["scikit-learn", "Pandas", "Plotly", "Flask"],
//     current: false,
//   },
//   {
//     role: "ML Intern",
//     company: "InfoTech Group",
//     period: "2023",
//     description: "Worked on NLP text classification, sentiment analysis, and contributed to training data pipelines.",
//     technologies: ["Python", "NLTK", "TensorFlow"],
//     current: false,
//   },
// ];

const testimonials = [
  {
    text: "Really good experience! Explains fantastically! Knows his stuff well and explains it in the clearest way possible.",
    author: "Marzieh Babaeianjelodar",
    rating: "5.0★",
  },
  {
    text: "Despite all the challenges he faces, he still works hard to make a way out of them effectively. He is always keen for new opportunities and lessons which help him grow. His artistic nature add up to his work as well and makes him unique. In my opinion, he has got the qualties that one is looking for to work effectively..",
    author: "M Hassan",
    rating: "5.0★",
  },
  {
    text: "Great communicator and very skilled. He is a valuable asset to any team or organization, and I have no doubt that he will continue to achieve great things in his future endeavours.",
    author: "Ali Amanat A.",
    rating: "5.0★",
  },
];

// const testimonials = [
//   {
//     text: "Really good teacher! Explains fantastically! Knows his stuff well and explains it in the clearest way possible.",
//     author: "Upwork Client",
//     rating: "5.0★",
//   },
//   {
//     text: "Naveed delivered an outstanding CCTV analytics system. His expertise in YOLO and real-time detection is impressive.",
//     author: "Upwork Client",
//     rating: "5.0★",
//   },
//   {
//     text: "Great communicator and very skilled. Completed the RAG chatbot project ahead of schedule with excellent quality.",
//     author: "Upwork Client",
//     rating: "5.0★",
//   },
// ];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 relative scroll-mt-24">
      <div className="absolute top-20 left-0 w-[400px] h-[400px] bg-primary/4 blur-[140px] rounded-full" />
      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-heading">Career Journey</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Where I've <span className="text-gradient">Made Impact</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="space-y-4 mb-16"
        >
          {experience.map((exp, i) => (
            <motion.div key={exp.company} variants={staggerItem} className="group relative">
              <div className="flex gap-5">
                <div className="hidden md:flex flex-col items-center pt-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${exp.current ? 'bg-primary shadow-[0_0_8px_hsl(160_60%_45%/0.5)]' : 'bg-muted-foreground/30'} transition-colors`} />
                  {i < experience.length - 1 && <div className="w-px flex-1 bg-border/50 mt-2" />}
                </div>
                <div className="flex-1 p-6 rounded-2xl glass hover:glow-primary transition-all duration-500 hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide ${exp.current ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'}`}>
                      {exp.period}
                    </span>
                    <span className="text-xs text-muted-foreground">· {exp.company}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">{exp.role}</h3>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-[10px] bg-muted/60 border-0">{tech}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <p className="section-heading">Social Proof</p>
            <h3 className="font-display text-2xl font-bold">
              What Clients <span className="text-gradient-accent">Say</span>
            </h3>
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {testimonials.map((t, i) => (
              <motion.div key={i}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
                className="relative p-6 rounded-2xl glass group hover:glow-accent transition-all duration-500 hover:-translate-y-0.5"
              >
                <Quote className="text-accent/15 mb-3" size={28} />
                <p className="text-sm text-muted-foreground mb-5 italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-medium text-foreground/70">— {t.author}</p>
                  <span className="text-[11px] text-accent font-bold">{t.rating}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
