import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import profileImg from "@/assets/profile.png";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold font-display text-center mb-16"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 mx-auto rounded-2xl overflow-hidden glass-card p-1">
              <img
                src={profileImg}
                alt="Reetu Honavar"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm a Frontend Developer with 3+ years of experience building modern web applications. I specialize in React, TypeScript, and modern CSS frameworks to create pixel-perfect, responsive, and user-friendly interfaces.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              When I'm not coding, I enjoy exploring new technologies and continuously improving my skills. For me, coding is more than just a skill — it's a craft. I love creating intuitive user experiences where every pixel and interaction has a purpose.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              This portfolio showcases my journey as a developer and reflects my passion for combining creativity with technology to build impactful digital experiences.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
