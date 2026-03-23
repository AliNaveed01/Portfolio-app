import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Send, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: Mail, label: "Email", value: "naveedali3423@gmail.com", href: "mailto:naveedali3423@gmail.com" },
  { icon: Phone, label: "Phone", value: "+92 304 4757 540", href: "tel:+923044757540" },
  { icon: MapPin, label: "Location", value: "Lahore, Pakistan", href: null },
];

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/AliNaveed01" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/naveed-ali-l201244/" },
  { icon: ExternalLink, label: "Upwork", href: "https://www.upwork.com/freelancers/~01e5214c6acb903717" },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:naveedali3423@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    window.open(mailtoLink, "_blank");
    toast({ title: "Opening email client...", description: "Your message details have been pre-filled." });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 blur-[150px] rounded-full" />

        <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <p className="section-heading">Get In Touch</p>
            <h1 className="page-title">
              Let's <span className="text-gradient">Work Together</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Have a project in mind? Let's discuss how I can help bring your AI vision to life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Info - smaller column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-center gap-4 p-4 rounded-2xl glass hover:glow-primary transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary-foreground" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-medium hover:text-primary transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-sm font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-4">
                <h3 className="font-display text-xs tracking-widest uppercase text-muted-foreground mb-3">Social Links</h3>
                <div className="flex gap-2">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="p-3 rounded-xl glass hover:glow-primary hover:text-primary transition-all duration-300"
                      aria-label={s.label}
                    >
                      <s.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>

              <Button asChild size="lg" className="bg-gradient-accent text-accent-foreground hover:opacity-90 w-full glow-accent">
                <a href="https://www.upwork.com/freelancers/~01e5214c6acb903717" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Book a Consultation <ArrowUpRight size={16} />
                </a>
              </Button>
            </motion.div>

            {/* Form - larger column */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3 p-8 rounded-2xl glass space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-medium tracking-wider uppercase text-muted-foreground mb-2 block">Name</label>
                  <Input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="bg-muted/50 border-border/50 focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs font-medium tracking-wider uppercase text-muted-foreground mb-2 block">Email</label>
                  <Input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="bg-muted/50 border-border/50 focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium tracking-wider uppercase text-muted-foreground mb-2 block">Subject</label>
                <Input placeholder="Project inquiry" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className="bg-muted/50 border-border/50 focus:border-primary" />
              </div>
              <div>
                <label className="text-xs font-medium tracking-wider uppercase text-muted-foreground mb-2 block">Message</label>
                <Textarea placeholder="Tell me about your project..." rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required className="bg-muted/50 border-border/50 focus:border-primary" />
              </div>
              <Button type="submit" size="lg" className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 glow-primary">
                <Send size={18} className="mr-2" /> Send Message
              </Button>
            </motion.form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
