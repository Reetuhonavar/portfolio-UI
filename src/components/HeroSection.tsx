import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { useState, useEffect } from "react";

const useTypingEffect = (text: string, speed: number = 150) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let i = 0;

    const type = () => {
      if (i < text.length) {
        setDisplayText(text.slice(0, i + 1));
        i++;
        setTimeout(type, speed);
      } else {
        setTimeout(() => {
          setDisplayText("");
          i = 0;
          type();
        }, 1200); // pause before restart
      }
    };

    type();
  }, [text, speed]);

  return displayText;
};


const HeroSection = () => {
const displayText = useTypingEffect("Reetu Honavar", 180);

  return (
    <section className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-20 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-primary font-medium mb-4 tracking-wider uppercase text-sm"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-4xl md:text-7xl lg:text-8xl font-bold font-display mb-6 gradient-text"
        >
          {displayText}
          <span className="animate-pulse font-light">|</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Passionate about building beautiful, responsive, and high-performance web applications with modern frontend technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="px-8 py-3 rounded-xl font-medium text-primary-foreground glow transition-all duration-300 hover:scale-105"
            style={{ background: "var(--gradient-primary)" }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-xl font-medium glass-card hover:scale-105 transition-all duration-300 gradient-border"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-5"
        >
          {[
            { icon: Github, href: "https://github.com/Reetuhonavar/" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/reetu-santoshkumar-honavar-1a26b6206" },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-card text-muted-foreground hover:text-foreground hover:scale-110 transition-all duration-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce"
        >
          <ArrowDown size={24} />
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
