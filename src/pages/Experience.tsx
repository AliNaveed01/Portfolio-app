import { motion } from "framer-motion";
import { Briefcase, Quote, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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

const Experience = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20 relative">
        <div className="absolute top-20 left-0 w-[400px] h-[400px] bg-primary/5 blur-[150px] rounded-full" />

        <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
            <p className="section-heading">Career Journey</p>
            <h1 className="page-title">
              Work <span className="text-gradient">Experience</span>
            </h1>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-6 mb-24">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className="flex gap-6">
                  {/* Timeline indicator */}
                  <div className="hidden md:flex flex-col items-center pt-2">
                    <div className={`w-3 h-3 rounded-full bg-${exp.color}`} />
                    {i < experience.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                  </div>

                  {/* Card */}
                  <div className="flex-1 p-8 rounded-2xl glass hover:glow-primary transition-all duration-500">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{exp.period}</span>
                      <ArrowRight size={14} className="text-muted-foreground hidden sm:block" />
                      <span className="text-sm text-muted-foreground">{exp.company}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-3">{exp.role}</h3>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs bg-muted/80">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-10">
              <p className="section-heading">What Clients Say</p>
              <h2 className="font-display text-3xl font-bold">
                Client <span className="text-gradient-accent">Testimonials</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative p-8 rounded-2xl glass group hover:glow-accent transition-all duration-500"
                >
                  <Quote className="text-accent/20 mb-4" size={32} />
                  <p className="text-sm text-muted-foreground mb-6 italic leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-foreground">— {t.author}</p>
                    <span className="text-xs text-accent font-bold">{t.rating}</span>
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

export default Experience;
