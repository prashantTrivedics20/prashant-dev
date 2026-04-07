import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { skills } from "../data";

const categoryColors: Record<string, string> = {
  "Languages & Runtime": "#00f5d4",
  "Backend": "#7c3aed",
  "Frontend": "#f59e0b",
  "Databases": "#10b981",
  "Architecture": "#ef4444",
  "Cloud & DevOps": "#3b82f6",
  "Messaging": "#ec4899",
  "Tools": "#8b5cf6",
};

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-mono tracking-widest uppercase">Tech Stack</span>
          <h2 className="text-4xl font-black mt-2">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(skills).map(([category, items], i) => {
            const color = categoryColors[category] || "#00f5d4";
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass rounded-xl p-5 hover:border-white/10 transition-all"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color }}>
                    {category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-md text-gray-300 bg-white/5 border border-white/5 hover:border-white/15 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* LeetCode callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 glass rounded-2xl p-6 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <span className="text-4xl">⚡</span>
            <div>
              <h3 className="font-black text-white text-lg">Competitive Programming</h3>
              <p className="text-gray-400 text-sm">Strong DSA foundation with 1800+ LeetCode problems solved</p>
            </div>
          </div>
          <a
            href="https://leetcode.com/u/trivedi_cs1/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 border border-amber-500/40 text-amber-400 rounded-lg hover:bg-amber-500/10 transition-all text-sm font-medium whitespace-nowrap"
          >
            View LeetCode →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
