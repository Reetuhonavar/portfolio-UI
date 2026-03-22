import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const techIcons = [
  "Next Js","React", "JavaScript", "HTML5", "CSS3", "Tailwind", "Bootstrap",
  "Git", "Figma", "Vite", "TypeScript", "Node.js","Rest API", "JSON", "Shadcn", "PHP", "Mysql", "CodeIgniter 4", "Jest",
  "AMP", "Python", "Machine Learning"
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold font-display text-center mb-16"
        >
          My <span className="gradient-text">Skills</span>
        </motion.h2>


        {/* Tech Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {techIcons.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
              whileHover={{ scale: 1.1, y: -4 }}
              className="glass-card rounded-xl p-4 text-center cursor-default"
            >
              <span className="text-xs font-medium text-muted-foreground">{tech}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
