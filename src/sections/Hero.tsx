import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ChevronDown, Terminal } from "lucide-react";
import { stats } from "../data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,212,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00f5d4]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7c3aed]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <motion.div {...fadeUp(0.1)} className="flex items-center gap-2 mb-4">
              <Terminal className="w-4 h-4 text-accent" />
              <span className="text-accent text-sm font-mono tracking-widest uppercase">
                Software Engineer
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.2)} className="text-5xl lg:text-7xl font-black mb-4 leading-tight">
              Hi, I'm{" "}
              <span className="gradient-text glow-text">Prashant</span>
            </motion.h1>

            <motion.p {...fadeUp(0.3)} className="text-xl text-gray-400 mb-6 leading-relaxed max-w-lg">
              Backend engineer crafting{" "}
              <span className="text-accent">scalable APIs</span>,{" "}
              <span className="text-purple-400">distributed systems</span>, and{" "}
              <span className="text-amber-400">AI-powered tools</span> that solve real problems.
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-3 mb-8">
              {["Node.js", "TypeScript", "Python", "Gen AI", "Microservices"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-mono border border-accent/30 text-accent/80 rounded-full bg-accent/5"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 py-3 bg-accent text-black font-bold rounded-lg hover:opacity-90 transition-all glow"
              >
                View Projects
              </a>
              <a
                href="mailto:prashant.trivedi07991@gmail.com"
                className="px-6 py-3 border border-white/20 text-gray-300 rounded-lg hover:border-accent hover:text-accent transition-all"
              >
                Get In Touch
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.6)} className="flex items-center gap-5 mt-8">
              {[
                { icon: Github, href: "https://github.com/prashantTrivedics20?tab=repositories", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/prashant-trivedi-66956b219/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:prashant.trivedi07991@gmail.com", label: "Email" },
                { icon: Phone, href: "tel:+917991666248", label: "Phone" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/50 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — Stats + Terminal card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            {/* Terminal window */}
            <div className="glass rounded-2xl overflow-hidden border border-white/10">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/2">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-xs text-gray-500 font-mono">prashant@portfolio:~</span>
              </div>
              <div className="p-6 font-mono text-sm space-y-2">
                <p><span className="text-accent">$</span> <span className="text-gray-300">whoami</span></p>
                <p className="text-gray-400 pl-2">Prashant Kumar — Software Engineer</p>
                <p className="mt-3"><span className="text-accent">$</span> <span className="text-gray-300">cat skills.json</span></p>
                <div className="pl-2 text-gray-400 space-y-1">
                  <p><span className="text-purple-400">"backend"</span>: <span className="text-amber-400">"Node.js, TypeScript, Python"</span></p>
                  <p><span className="text-purple-400">"databases"</span>: <span className="text-amber-400">"PostgreSQL, MongoDB, Redis"</span></p>
                  <p><span className="text-purple-400">"cloud"</span>: <span className="text-amber-400">"AWS, Docker, Kafka"</span></p>
                  <p><span className="text-purple-400">"ai"</span>: <span className="text-amber-400">"LangChain, LangGraph"</span></p>
                </div>
                <p className="mt-3"><span className="text-accent">$</span> <span className="text-gray-300">leetcode --stats</span></p>
                <p className="text-green-400 pl-2">✓ 1800+ problems solved</p>
                <p className="mt-3"><span className="text-accent">$</span> <span className="text-gray-300 animate-pulse">_</span></p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-black gradient-text">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-gray-600 cursor-pointer"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
