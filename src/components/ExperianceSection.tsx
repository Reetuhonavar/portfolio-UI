import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ExperianceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experiance" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold font-display text-center mb-16"
        >
          My <span className="gradient-text">Experiance</span>
        </motion.h2>

        <motion.div>
            <h3 className="font-display font-semibold text-lg mb-2 text-center">Software Developer - Web</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
                Appiness Interactive Pvt Ltd, Bangalore <br /> 2022 - Present
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
                As a Software Developer, I have been responsible for developing and optimizing high-performance front-end solutions. My key focus areas include:
            </p>
            <ul className="list-disc pl-5 text-muted-foreground leading-relaxed mb-6">
                <li>Front-End Technologies: Worked with modern technologies like Next.js, React, JavaScript, and CSS to create dynamic, responsive, and visually appealing web applications.</li>
                <li>Optimization: Applied best practices in performance optimization, ensuring fast load times and smooth user experiences across devices.</li>
                <li>Code Reviews: Conducted thorough code reviews, ensuring high-quality standards and consistent coding practices across the team.</li>
                <li>Performance Improvements: Continuously improved website performance by identifying and resolving bottlenecks, applying optimization techniques for faster rendering, and implementing SEO enhancements like structured data, meta tags, and image optimization.</li>
                <li>Collaborative Development: Collaborated with cross-functional teams to build and deliver end-to-end solutions, ensuring alignment with user needs and business goals.</li>
                <li>Landing Pages & Newsletters: Developed and optimized landing pages, focusing on conversion-driven design. Worked on creating engaging and responsive newsletters that provide a seamless user experience.</li>
                <li>Dashboards: Built and maintained interactive dashboards with dynamic data visualization, focusing on usability, performance, and real-time insights.</li>
            </ul>
        </motion.div>

      </div>
    </section>
  );
};

export default ExperianceSection;
