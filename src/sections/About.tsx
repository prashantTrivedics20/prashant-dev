import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { Zap, Globe, Brain, Code } from "lucide-react";

const cards = [
  {
    icon: Code,
    title: "Backend Engineering",
    desc: "2+ years building production APIs with Node.js, TypeScript, and Python. Focus on reliability, performance, and clean architecture.",
    color: "#00f5d4",
  },
  {
    icon: Globe,
    title: "Distributed Systems",
    desc: "Experienced with Kafka, Redis queues, WebSockets, and microservice patterns for high-throughput, fault-tolerant systems.",
    color: "#7c3aed",
  },
  {
    icon: Brain,
    title: "Generative AI",
    desc: "Building AI-powered tools using LangChain and LangGraph — from calendar assistants to intelligent workflow automation.",
    color: "#f59e0b",
  },
  {
    icon: Zap,
    title: "Performance Obsessed",
    desc: "Consistently delivering measurable results: 30-50% efficiency gains through caching, query optimization, and async processing.",
    color: "#10b981",
  },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-mono tracking-widest uppercase">About Me</span>
          <h2 className="text-4xl font-black mt-2">
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              I'm a Software Engineer with a passion for building systems that scale. My core is backend
              — REST APIs, async processing, database optimization — but I'm equally comfortable
              integrating third-party services, setting up cloud infrastructure, or wiring up an AI agent.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              At Ksolves, I worked on a Global Diagnostic Tool platform, integrating healthcare APIs,
              building webhook services, and automating workflows that reduced manual operations by 50%.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Outside work, I grind LeetCode (1800+ problems) and explore Generative AI — currently
              building tools with LangChain and LangGraph.
            </p>

            <div className="flex gap-4 mt-8">
              <a
                href="mailto:prashant.trivedi07991@gmail.com"
                className="px-5 py-2.5 bg-accent text-black font-bold rounded-lg hover:opacity-90 transition-all text-sm"
              >
                Contact Me
              </a>
              <a
                href="https://github.com/prashantTrivedics20?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-white/20 text-gray-300 rounded-lg hover:border-accent hover:text-accent transition-all text-sm"
              >
                View GitHub
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass rounded-xl p-5 hover:border-white/10 transition-all group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${card.color}15` }}
                >
                  <card.icon className="w-5 h-5" style={{ color: card.color }} />
                </div>
                <h3 className="font-bold text-sm mb-2 text-white">{card.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
