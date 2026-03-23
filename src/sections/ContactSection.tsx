import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Send, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: Mail, label: "Email", value: "work.naveed.ali@gmail.com", href: "mailto:work.naveed.ali@gmail.com" },
  { icon: Phone, label: "Phone", value: "+92 337 466 6511", href: "tel:+923374666511" },
  { icon: MapPin, label: "Location", value: "Lahore, Pakistan", href: null },
];

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/AliNaveed01" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/naveed-ali-l201244/" },
  { icon: ExternalLink, label: "Upwork", href: "https://www.upwork.com/freelancers/~01e5214c6acb903717" },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:work.naveed.ali@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    window.open(mailtoLink, "_blank");
    toast({ title: "Opening email client...", description: "Your message details have been pre-filled." });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 relative scroll-mt-24">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/4 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/4 blur-[140px] rounded-full" />

      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-heading">Get In Touch</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Let's Discuss Your <span className="text-gradient">Next Engagement</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mt-3 text-sm">
            Available for full-time roles, contract engagements, and consulting. Reach out to discuss how I can contribute to your team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-center gap-3 p-4 rounded-xl glass hover:glow-primary transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-primary-foreground" size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-medium hover:text-primary transition-colors">{item.value}</a>
                  ) : (
                    <p className="text-sm font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="pt-2">
              <h3 className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3 font-semibold">Profiles</h3>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="p-2.5 rounded-lg glass hover:glow-primary hover:text-primary transition-all duration-300" aria-label={s.label}
                  >
                    <s.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <Button asChild size="lg" className="bg-gradient-accent text-accent-foreground hover:opacity-90 w-full glow-accent rounded-xl h-11">
              <a href="https://www.upwork.com/services/consultation/development-it-naveed-2014188152005455318" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Calendar size={16} /> Book a Consultation
              </a>
            </Button>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 p-6 rounded-2xl glass space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground mb-1.5 block">Name</label>
                <Input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="bg-muted/40 border-border/30 focus:border-primary h-10 rounded-lg" />
              </div>
              <div>
                <label className="text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground mb-1.5 block">Email</label>
                <Input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="bg-muted/40 border-border/30 focus:border-primary h-10 rounded-lg" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground mb-1.5 block">Subject</label>
              <Input placeholder="Role inquiry, contract, or consultation" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className="bg-muted/40 border-border/30 focus:border-primary h-10 rounded-lg" />
            </div>
            <div>
              <label className="text-[10px] font-semibold tracking-[0.15em] uppercase text-muted-foreground mb-1.5 block">Message</label>
              <Textarea placeholder="Tell me about the role, project, or how I can help..." rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required className="bg-muted/40 border-border/30 focus:border-primary rounded-lg" />
            </div>
            <Button type="submit" size="lg" className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 glow-primary rounded-xl h-11">
              <Send size={16} className="mr-2" /> Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;