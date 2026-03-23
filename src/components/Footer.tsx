import { Github, Linkedin, ExternalLink, Mail, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border/30 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-primary/4 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 md:px-6 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="font-display text-xl font-bold text-gradient mb-2">Naveed Ali</h3>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              AI/ML Engineer — building production-grade computer vision, LLM pipelines, and AI automation systems.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3 font-semibold">Navigate</h4>
            <div className="flex flex-col gap-1.5">
              {[
                { label: "Services", id: "services" },
                { label: "Projects", id: "projects" },
                { label: "Experience", id: "experience" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <button key={link.label} onClick={() => scrollTo(link.id)}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group text-left"
                >
                  {link.label}
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-3 font-semibold">Connect</h4>
            <div className="flex gap-1.5">
              {[
                { icon: Github, href: "https://github.com/AliNaveed01", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/naveed-ali-l201244/", label: "LinkedIn" },
                { icon: ExternalLink, href: "https://www.upwork.com/freelancers/~01e5214c6acb903717", label: "Upwork" },
                { icon: Mail, href: "mailto:work.naveed.ali@gmail.com", label: "Email" },
              ].map((s) => (
                <a key={s.label} href={s.href} target={s.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer"
                  className="p-2 rounded-lg glass hover:glow-primary hover:text-primary transition-all duration-300" aria-label={s.label}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-muted-foreground/60">
          <span>© {new Date().getFullYear()} Naveed Ali. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with <span className="text-primary">♥</span> and AI
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;