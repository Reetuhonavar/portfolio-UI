import { Github, Linkedin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8 px-6">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Reetu Honavar. Built with React & Tailwind.
      </p>
      <div className="flex gap-4">
        {[
          { icon: Github, href: "https://github.com/Reetuhonavar/" },
          { icon: Linkedin, href: "https://www.linkedin.com/in/reetu-santoshkumar-honavar-1a26b6206" },
        ].map(({ icon: Icon, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
