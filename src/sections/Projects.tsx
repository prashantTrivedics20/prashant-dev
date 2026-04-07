import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { projects } from "../data";
import { ExternalLink, Github, CheckCircle } from "lucide-react";

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-mono tracking-widest uppercase">Portfolio</span>
          <h2 className="text-4xl font-black mt-2">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Production-grade projects spanning AI, distributed systems, and secure APIs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all group"
            >
              {/* Card header */}
              <div
                className="h-2 w-full"
                style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
              />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{project.icon}</span>
                    <h3 className="text-lg font-black text-white">{project.title}</h3>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-8 h-8 glass rounded-lg flex items-center justify-center text-gray-500 hover:text-accent transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live Demo"
                        className="w-8 h-8 glass rounded-lg flex items-center justify-center text-gray-500 hover:text-accent transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="w-8 h-8 glass rounded-lg flex items-center justify-center text-gray-700 cursor-not-allowed">
                        <ExternalLink className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

                {/* Highlights */}
                <div className="space-y-2 mb-5">
                  {project.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 shrink-0" style={{ color: project.color }} />
                      <span className="text-gray-500 text-xs">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono rounded-md"
                      style={{
                        backgroundColor: `${project.color}10`,
                        color: project.color,
                        border: `1px solid ${project.color}25`,
                      }}
                    >
                      {t}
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
}
