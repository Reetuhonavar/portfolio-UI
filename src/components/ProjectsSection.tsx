import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import project1 from "@/assets/project1.webp";
import project2 from "@/assets/project2.webp";
import project3 from "@/assets/project3.webp";
import project4 from "@/assets/project4.webp";


const projects = [
  {
    title: "Dashboard Applications",
    description: "Developed interactive dashboards with charts, filters, and real-time data updates. Focused on performance, reusable components, and scalable UI architecture.",
    image: project4, // use your dummy/mock dashboard image here
    tags: ["React", "Next Js", "APIs", "Charts", "Performance"],
  },
  {
    title: "Websites",
    description: "Developed responsive and SEO-friendly website pages with modern UI, performance optimization, and cross-browser compatibility using HTML, CSS, JavaScript, React, and Next.js.",
    image: project1,
    tags: ["HTML", "CSS", "JavaScript", "React", "Next Js", "SEO"],
  },
  {
    title: "Landing Pages",
    description: "Designed and developed high-converting landing pages with responsive layouts and smooth UI interactions.",
    image: project2,
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    title: "Email Newsletter",
    description: "Built responsive email newsletters compatible with multiple email clients and optimized for engagement.",
    image: project3,
    tags: ["HTML Email", "CSS", "Responsive Email"],
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold font-display text-center mb-16"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-5">
                <h3 className="font-display font-semibold text-lg mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
