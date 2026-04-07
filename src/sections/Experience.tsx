import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { experience } from "../data";
import { CheckCircle, Briefcase } from "lucide-react";

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-mono tracking-widest uppercase">Career</span>
          <h2 className="text-4xl font-black mt-2">
            Professional <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-purple-500/30 to-transparent hidden md:block" />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative md:pl-20"
            >
              {/* Timeline dot */}
              <div className="absolute left-5 top-6 w-6 h-6 rounded-full bg-accent/20 border-2 border-accent hidden md:flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>

              <div className="glass rounded-2xl p-8 border border-white/5 hover:border-accent/20 transition-all">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-white">{exp.company}</h3>
                      <p className="text-accent font-medium">{exp.role}</p>
                    </div>
                  </div>
                  <span className="px-4 py-1.5 glass rounded-full text-sm text-gray-400 font-mono border border-white/10">
                    {exp.period}
                  </span>
                </div>

                <p className="text-gray-400 mb-6">{exp.description}</p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {exp.achievements.map((a, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + j * 0.05 }}
                      className="flex items-start gap-2"
                    >
                      <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      <span className="text-gray-400 text-sm">{a}</span>
                    </motion.div>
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
